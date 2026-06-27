"use client";

import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Copy,
} from "lucide-react";

interface MeetingControlsProps {
  isMicMuted: boolean;
  isCameraOff: boolean;
  toggleMic: () => void;
  toggleCamera: () => void;
  copyRoomLink: () => void;
  leaveRoom: () => void;
}

export default function MeetingControls({
  isMicMuted,
  isCameraOff,
  toggleMic,
  toggleCamera,
  copyRoomLink,
  leaveRoom,
}: MeetingControlsProps) {
  return (
    <div
      className="
        fixed
        bottom-4
        left-1/2
        z-50
        flex
        -translate-x-1/2
        items-center
        gap-2
        rounded-full
        border
        border-white/10
        bg-slate-900/90
        px-3
        py-3
        shadow-2xl
        backdrop-blur-xl

        sm:bottom-6
        sm:gap-3
        sm:px-5

        lg:bottom-8
        lg:gap-4
        lg:px-6
      "
    >
      {/* Microphone */}

      <button
        onClick={toggleMic}
        className={`
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          transition-all
          duration-300
          hover:scale-105

          sm:h-12
          sm:w-12

          lg:h-14
          lg:w-14

          ${
            isMicMuted
              ? "bg-red-500 text-white"
              : "bg-slate-700 text-white hover:bg-slate-600"
          }
        `}
      >
        {isMicMuted ? (
          <MicOff className="h-5 w-5 lg:h-6 lg:w-6" />
        ) : (
          <Mic className="h-5 w-5 lg:h-6 lg:w-6" />
        )}
      </button>

      {/* Camera */}

      <button
        onClick={toggleCamera}
        className={`
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          transition-all
          duration-300
          hover:scale-105

          sm:h-12
          sm:w-12

          lg:h-14
          lg:w-14

          ${
            isCameraOff
              ? "bg-red-500 text-white"
              : "bg-slate-700 text-white hover:bg-slate-600"
          }
        `}
      >
        {isCameraOff ? (
          <VideoOff className="h-5 w-5 lg:h-6 lg:w-6" />
        ) : (
          <Video className="h-5 w-5 lg:h-6 lg:w-6" />
        )}
      </button>

      {/* Copy Invite */}

      <button
        onClick={copyRoomLink}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          bg-slate-700
          text-white
          transition-all
          duration-300
          hover:scale-105
          hover:bg-slate-600

          sm:h-12
          sm:w-12

          lg:h-14
          lg:w-14
        "
      >
        <Copy className="h-5 w-5 lg:h-6 lg:w-6" />
      </button>

      {/* Leave */}

      <button
        onClick={leaveRoom}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          bg-red-600
          text-white
          transition-all
          duration-300
          hover:scale-105
          hover:bg-red-700

          sm:h-12
          sm:w-12

          lg:h-14
          lg:w-14
        "
      >
        <PhoneOff className="h-5 w-5 lg:h-6 lg:w-6" />
      </button>
    </div>
  );
}