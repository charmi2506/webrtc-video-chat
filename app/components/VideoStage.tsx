"use client";

interface VideoStageProps {
  localVideoRef: React.RefObject<HTMLVideoElement | null>;
  remoteStreams: {
    id: string;
    stream: MediaStream;
    connectionState?: string;
  }[];
  remoteCount: number;
  isMicMuted: boolean;
}

export default function VideoStage({
  localVideoRef,
  remoteStreams,
  remoteCount,
  isMicMuted,
}: VideoStageProps) {
  return (
    <section className="relative flex h-full min-h-0 flex-1 overflow-hidden rounded-[24px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 shadow-2xl">

      {/* Remote Video Area */}

      <div className="flex flex-1 items-center justify-center">

        {remoteStreams.length > 0 ? (
          remoteStreams.map((remote) => (
            <video
              key={remote.id}
              autoPlay
              playsInline
              ref={(video) => {
                if (video) {
                  video.srcObject = remote.stream;
                }
              }}
              className="h-full w-full rounded-3xl object-cover"
            />
          ))
        ) : (
          <div className="flex max-w-xl flex-col items-center justify-center px-6 text-center">

            <div className="mb-6 text-6xl sm:text-7xl lg:text-8xl">
              👥
            </div>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Waiting for participants
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base lg:text-lg">
              Share your meeting invite link with others.
              <br />
              Participants will appear here as soon as they join.
            </p>

          </div>
        )}

      </div>

      {/* Local Camera */}

      <div
        className="
          absolute
          bottom-24
          right-3
          w-36
          overflow-hidden
          rounded-2xl
          border
          border-white/15
          bg-black
          backdrop-blur-xl
          shadow-[0_30px_70px_rgba(0,0,0,.55)]

          sm:bottom-28
          sm:right-5
          sm:w-44

          md:bottom-32
          md:w-56

          lg:bottom-36
          lg:right-6
          lg:w-[280px]
        "
      >

        <div className="flex items-center justify-between bg-black/70 px-3 py-2 text-[10px] font-medium text-white sm:px-4 sm:text-xs">

          <span>You</span>

          <span
            className={`flex items-center gap-2 ${
              isMicMuted ? "text-red-300" : "text-emerald-300"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isMicMuted ? "bg-red-400" : "bg-emerald-400"
              }`}
            />

            {isMicMuted ? "Muted" : "Live"}

          </span>

        </div>

        <video
          ref={localVideoRef}
          autoPlay
          muted
          playsInline
          className="aspect-video w-full bg-black object-cover"
        />

      </div>

      {/* Participants Badge */}

      <div
        className="
          absolute
          left-3
          top-3
          rounded-full
          border
          border-slate-700
          bg-black/40
backdrop-blur-xl
border-white/10
          px-3
          py-2
          text-xs
          font-medium
          text-slate-200
          backdrop-blur-xl

          sm:left-5
          sm:top-5
          sm:px-4
          sm:text-sm

          lg:left-6
          lg:top-6
          lg:px-5
        "
      >

        👥 Participants • {remoteCount + 1}

      </div>

    </section>
  );
}