"use client";

import {
  FormEvent,
  use,
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";
import { io, Socket } from "socket.io-client";
import MeetingHeader from "@/app/components/MeetingHeader";
import VideoStage from "@/app/components/VideoStage";
import MeetingControls from "@/app/components/MeetingControls";
import { Send } from "lucide-react";

type ConnectionState =
  | "connecting"
  | "ready"
  | "error";

type RemoteStreamEntry = {
  id: string;
  stream: MediaStream;
  connectionState: RTCPeerConnectionState;
};

type ChatMessage = {
  id: string;
  sender: string;
  message: string;
  timestamp: number;
};

const peerConnections: Record<
  string,
  RTCPeerConnection
> = {};

export default function RoomPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const router = useRouter();

  const localVideoRef =
    useRef<HTMLVideoElement>(null);

  const localStreamRef =
    useRef<MediaStream | null>(null);

  const socketRef =
    useRef<Socket | null>(null);

  const pendingCandidatesRef = useRef<
    Record<string, RTCIceCandidateInit[]>
  >({});

  const [remoteStreams, setRemoteStreams] =
    useState<RemoteStreamEntry[]>([]);

  const [chatMessages, setChatMessages] =
    useState<ChatMessage[]>([]);

  const [messageDraft, setMessageDraft] =
    useState("");

  const [status, setStatus] =
    useState<ConnectionState>("connecting");

  const [socketConnected, setSocketConnected] =
    useState(false);
    
const [copied, setCopied] = useState(false);

  const [errorMessage, setErrorMessage] =
    useState<string | null>(null);

  const [roomLinkCopied, setRoomLinkCopied] =
    useState(false);

  const [isMicMuted, setIsMicMuted] =
    useState(false);

  const [isCameraOff, setIsCameraOff] =
    useState(false);

  useEffect(() => {
    let isMounted = true;

    const start = async () => {
      try {
        setStatus("connecting");
        setErrorMessage(null);

        const stream =
          await navigator.mediaDevices.getUserMedia(
            {
              video: true,
              audio: true,
            }
          );

        if (!isMounted) {
          stream.getTracks().forEach((track) => {
            track.stop();
          });

          return;
        }

        localStreamRef.current = stream;

        if (localVideoRef.current) {
          localVideoRef.current.srcObject =
            stream;
        }

        const socket = io({
          transports: ["websocket", "polling"],
          reconnection: true,
          reconnectionAttempts: 12,
          reconnectionDelay: 500,
        });
        socketRef.current = socket;

        const joinRoom = () => {
          socket.emit("join-room", roomId);
          setStatus("ready");
          setSocketConnected(true);
        };

        const handleAllUsers = (
          users: string[]
        ) => {
          users.forEach((userId) => {
            createPeer(userId, true, socket);
          });
        };

        const handleUserJoined = (
          userId: string
        ) => {
          createPeer(userId, false, socket);
        };

        const handleOffer = async ({
          sdp,
          caller,
        }: {
          sdp: RTCSessionDescriptionInit;
          caller: string;
        }) => {
          const peer = createPeer(
            caller,
            false,
            socket
          );

          await peer.setRemoteDescription(
            new RTCSessionDescription(sdp)
          );

          flushPendingCandidates(
            caller,
            peer
          );

          const answer = await peer.createAnswer();

          await peer.setLocalDescription(answer);

          socket.emit("answer", {
            target: caller,
            sdp: answer,
          });
        };

        const handleAnswer = async ({
          sdp,
          responder,
        }: {
          sdp: RTCSessionDescriptionInit;
          responder: string;
        }) => {
          const peer =
            peerConnections[responder];

          if (!peer) {
            return;
          }

          await peer.setRemoteDescription(
            new RTCSessionDescription(sdp)
          );

          flushPendingCandidates(
            responder,
            peer
          );
        };

        const handleIceCandidate = async ({
          candidate,
          from,
        }: {
          candidate: RTCIceCandidateInit;
          from: string;
        }) => {
          const peer = peerConnections[from];

          if (
            peer &&
            peer.remoteDescription
          ) {
            await peer.addIceCandidate(
              new RTCIceCandidate(candidate)
            );

            return;
          }

          pendingCandidatesRef.current[from] = [
            ...(pendingCandidatesRef.current[
              from
            ] ?? []),
            candidate,
          ];
        };

        const handleUserLeft = (id: string) => {
          removePeer(id);
        };

        const handleChatMessage = ({
          id,
          sender,
          message,
          timestamp,
        }: ChatMessage) => {
          setChatMessages((prev) => {
            if (prev.some((entry) => entry.id === id)) {
              return prev;
            }

            return [
              ...prev,
              {
                id,
                sender,
                message,
                timestamp,
              },
            ];
          });
        };

        const handleDisconnect = () => {
          setSocketConnected(false);
          setStatus("connecting");
        };

        const handleConnectError = () => {
          setSocketConnected(false);
          setStatus("error");
          setErrorMessage(
            "Unable to reach signaling server. Please refresh and try again."
          );
        };

        socket.on("connect", joinRoom);
        socket.on("all-users", handleAllUsers);
        socket.on("user-joined", handleUserJoined);
        socket.on("offer", handleOffer);
        socket.on("answer", handleAnswer);
        socket.on(
          "ice-candidate",
          handleIceCandidate
        );
        socket.on("user-left", handleUserLeft);
        socket.on("disconnect", handleDisconnect);
        socket.on("connect_error", handleConnectError);
        socket.on(
          "chat-message",
          handleChatMessage
        );

        if (socket.connected) {
          joinRoom();
        }
      } catch (error) {
        console.error(error);
        setStatus("error");
        setErrorMessage(
          "Camera and microphone access is required to join the room."
        );
      }
    };

    void start();

    return () => {
      isMounted = false;
      cleanup();
    };
  }, []);

  const createPeer = (
    userId: string,
    initiator: boolean,
    socket: Socket
  ) => {
    const existingPeer =
      peerConnections[userId];

    if (existingPeer) {
      return existingPeer;
    }

    const peer = new RTCPeerConnection({
      iceTransportPolicy: "all",

      iceServers: [
        {
          urls: "stun:stun.relay.metered.ca:80",
        },

        {
          urls: "turn:global.relay.metered.ca:80",
          username: "f9145152db8617ad402cfe95",
          credential: "TUgRPYxTGbrp7tq3",
        },

        {
          urls:
            "turn:global.relay.metered.ca:80?transport=tcp",
          username: "f9145152db8617ad402cfe95",
          credential: "TUgRPYxTGbrp7tq3",
        },

        {
          urls: "turn:global.relay.metered.ca:443",
          username: "f9145152db8617ad402cfe95",
          credential: "TUgRPYxTGbrp7tq3",
        },

        {
          urls:
            "turns:global.relay.metered.ca:443?transport=tcp",
          username: "f9145152db8617ad402cfe95",
          credential: "TUgRPYxTGbrp7tq3",
        },
      ],
    });

    peerConnections[userId] = peer;

    localStreamRef.current
      ?.getTracks()
      .forEach((track) => {
        peer.addTrack(
          track,
          localStreamRef.current!
        );
      });

    peer.ontrack = (event) => {
      const stream = event.streams[0];

      if (!stream) {
        return;
      }

      setRemoteStreams((prev) => {
        const exists = prev.find(
          (stream) => stream.id === userId
        );

        if (exists) {
          return prev;
        }

        return [
          ...prev,
          {
            id: userId,
            stream,
            connectionState:
              peer.connectionState,
          },
        ];
      });
    };

    peer.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", {
          target: userId,
          candidate: event.candidate,
        });
      }
    };

    peer.onconnectionstatechange = () => {
      const connectionState =
        peer.connectionState;

      setRemoteStreams((prev) =>
        prev.map((stream) =>
          stream.id === userId
            ? {
                ...stream,
                connectionState,
              }
            : stream
        )
      );

      if (
        connectionState === "failed" ||
        connectionState === "closed" ||
        connectionState === "disconnected"
      ) {
        removePeer(userId);
      }
    };

    if (initiator) {
      void createOffer(peer, userId, socket);
    }

    return peer;
  };

  const createOffer = async (
    peer: RTCPeerConnection,
    userId: string,
    socket: Socket
  ) => {
    const offer = await peer.createOffer();

    await peer.setLocalDescription(offer);

    socket.emit("offer", {
      target: userId,
      sdp: offer,
      caller: socket.id,
    });
  };

  const flushPendingCandidates = (
    userId: string,
    peer: RTCPeerConnection
  ) => {
    const pendingCandidates =
      pendingCandidatesRef.current[userId];

    if (!pendingCandidates?.length) {
      return;
    }

    pendingCandidates.forEach((candidate) => {
      void peer.addIceCandidate(
        new RTCIceCandidate(candidate)
      );
    });

    delete pendingCandidatesRef.current[userId];
  };

  const removePeer = (userId: string) => {
    const peer = peerConnections[userId];

    if (peer) {
      peer.close();
      delete peerConnections[userId];
    }

    delete pendingCandidatesRef.current[userId];

    setRemoteStreams((prev) =>
      prev.filter((stream) => stream.id !== userId)
    );
  };

  const cleanup = () => {
    Object.values(peerConnections).forEach(
      (peer) => {
        peer.close();
      }
    );

    Object.keys(peerConnections).forEach((id) => {
      delete peerConnections[id];
    });

    pendingCandidatesRef.current = {};

    if (socketRef.current) {
      socketRef.current.removeAllListeners();
      socketRef.current.disconnect();
      socketRef.current = null;
    }

    setSocketConnected(false);

    if (localStreamRef.current) {
      localStreamRef.current
        .getTracks()
        .forEach((track) => {
          track.stop();
        });

      localStreamRef.current = null;
    }
  };

  const toggleMic = () => {
    const stream = localStreamRef.current;

    if (!stream) {
      return;
    }

    const nextMuted = !isMicMuted;

    stream.getAudioTracks().forEach((track) => {
      track.enabled = !nextMuted;
    });

    setIsMicMuted(nextMuted);
  };

  const toggleCamera = () => {
    const stream = localStreamRef.current;

    if (!stream) {
      return;
    }

    const nextCameraOff = !isCameraOff;

    stream.getVideoTracks().forEach((track) => {
      track.enabled = !nextCameraOff;
    });

    setIsCameraOff(nextCameraOff);
  };

  const copyRoomLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  } catch (err) {
    console.error(err);
  }
};

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = messageDraft.trim();
    const socket = socketRef.current;

    if (!message || !socket || !socket.connected) {
      return;
    }

    const messageId =
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${socket.id ?? "local"}-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2)}`;

    const timestamp = Date.now();

    setChatMessages((prev) => [
      ...prev,
      {
        id: messageId,
        sender: socket.id ?? "local",
        message,
        timestamp,
      },
    ]);

    socket.emit("chat-message", {
      roomId,
      id: messageId,
      message,
      sender: socket.id ?? "local",
      timestamp,
    });

    setMessageDraft("");
  };

  const leaveRoom = () => {
    cleanup();
    router.push("/");
  };

  const remoteCount = remoteStreams.length;

  return (
    <div className="h-screen overflow-hidden bg-[#090B14] text-white">
      <main className="mx-auto flex h-full max-w-7xl flex-col px-6 py-5">
  <MeetingHeader
  roomId={roomId}
  socketConnected={socketConnected}
  copied={copied}
  copyRoomLink={copyRoomLink}
  leaveRoom={leaveRoom}
/>
        {errorMessage ? (
          <div className="rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
            {errorMessage}
          </div>
        ) : null}

        <div
  className="
    mt-5
    grid
    flex-1
    min-h-0
    gap-5
    overflow-hidden
    grid-cols-1
    lg:grid-cols-[minmax(0,1fr)_390px]
    xl:grid-cols-[minmax(0,1fr)_420px]
  "
>
          <VideoStage
  localVideoRef={localVideoRef}
  remoteStreams={remoteStreams}
  remoteCount={remoteCount}
  isMicMuted={isMicMuted}
/>
         <aside
  className="
    flex
    h-full
    min-h-0
    min-w-0
    flex-col
    overflow-hidden
    rounded-[30px]
    border
    border-white/10
    bg-slate-950/80
    shadow-2xl
    backdrop-blur-xl
  "
>
  {/* Header */}

  <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">

    <div>

      <h2 className="text-3xl font-bold text-white">
        Chat
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        {remoteCount + 1} participant
        {remoteCount === 0 ? "" : "s"} online
      </p>

    </div>

    <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

  </div>

  {/* Messages */}

  <div
    data-test-id="chat-message-list"
    className="
    flex-1
    min-h-0
    overflow-y-auto
    overflow-x-hidden
    px-5
    py-5
    space-y-4
  "
  >

    {chatMessages.length ? (

      chatMessages.map((message) => {

        const isMe =
          message.sender === socketRef.current?.id ||
          message.sender === "local";

        return (

          <div
            key={message.id}
            className={`flex ${
              isMe
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
            className={`
  max-w-[80%]
  lg:max-w-[82%]
  break-words
  rounded-3xl
  px-4
  py-3
  transition-all
  duration-200
  hover:scale-[1.02]
  ${
    isMe
      ? "bg-gradient-to-r from-cyan-600 to-blue-600"
      : "bg-slate-800 hover:bg-slate-700/70"
  }
`}
            >

              <div className="mb-2 flex items-center justify-between gap-4">

                <span
                  className={`text-sm font-semibold ${
                    isMe
                      ? "text-white"
                      : "text-cyan-400"
                  }`}
                >
                  {isMe ? "You" : "Guest"}
                </span>

                <span
                  className={`shrink-0 text-xs ${
                    isMe
                      ? "text-cyan-100/80"
                      : "text-slate-400"
                  }`}
                >
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>

              </div>

              <p
                className={`
                  break-words
                  whitespace-pre-wrap
                  text-[15px]
                  leading-6
                  ${
                    isMe
                      ? "text-white"
                      : "text-slate-200"
                  }
                `}
              >
                {message.message}
              </p>

            </div>

          </div>

        );

      })

    ) : (

      <div className="flex h-full items-center justify-center">

        <div className="text-center">

          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-800">

            <span className="text-5xl">
              💬
            </span>

          </div>

          <h3 className="text-2xl font-semibold text-white">

            Start chatting

          </h3>

          <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-400">

            Send your first message to everyone in this meeting.

          </p>

        </div>

      </div>

    )}

  </div>

  {/* Input */}

  <div className="border-t border-slate-800 p-5">

    <form
      onSubmit={sendMessage}
      className="flex items-center gap-3"
    >

      <input
        value={messageDraft}
        onChange={(e) =>
          setMessageDraft(e.target.value)
        }
        placeholder="Type a message..."
        className="
          h-14
          flex-1
          rounded-2xl
          border
          border-slate-700
          bg-slate-800
          px-5
          text-white
          placeholder:text-slate-500
          outline-none
          transition-all
          duration-200
          focus:border-cyan-500
          focus:ring-2
          focus:ring-cyan-500/20
        "
      />

      <button
        type="submit"
        disabled={!socketConnected}
        className="
          flex
          h-14
          w-14
          shrink-0
          items-center
          justify-center
          rounded-2xl
          bg-gradient-to-r
          from-indigo-600
          to-cyan-500
          text-white
          transition-all
          duration-200
          hover:scale-105
          hover:shadow-lg
          hover:shadow-cyan-500/30
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >

        <Send size={22} />

      </button>

    </form>

  </div>

</aside>
        </div>
        <MeetingControls
  isMicMuted={isMicMuted}
  isCameraOff={isCameraOff}
  toggleMic={toggleMic}
  toggleCamera={toggleCamera}
  copyRoomLink={copyRoomLink}
  leaveRoom={leaveRoom}
/>
      </main>
    </div>
  );
}

function Video({
  stream,
  label,
  state,
}: {
  stream: MediaStream;
  label: string;
  state: RTCPeerConnectionState;
}) {
  const ref =
    useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-black/30" data-test-id="remote-video-container">
      <div className="flex items-center justify-between px-3 py-2 text-xs text-slate-300">
        <span className="truncate">{label}</span>
        <span>{state}</span>
      </div>
      <video
        ref={ref}
        autoPlay
        playsInline
        className="aspect-video w-full bg-black object-cover"
        data-test-id="remote-video"
      />
    </article>
  );
}