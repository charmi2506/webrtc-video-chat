"use client";
// import { Copy } from "lucide-react";
import { Copy, Check } from "lucide-react";
interface MeetingHeaderProps {
  roomId: string;
  socketConnected: boolean;
  copied: boolean;
  copyRoomLink: () => void;
  leaveRoom: () => void;
}

export default function MeetingHeader({
  roomId,
  socketConnected,
  copied,
  copyRoomLink,
  leaveRoom,
}: MeetingHeaderProps) {
  return (
    <header className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 backdrop-blur-xl">

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        {/* Left Section */}

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 text-xl shadow-lg sm:h-14 sm:w-14 sm:text-2xl">

            🌊

          </div>

          <div className="min-w-0">

            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">

              WaveMeet

            </h1>

            <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">

              Meeting ID

            </p>

            <p className="truncate text-sm font-medium text-slate-200 sm:text-base">

              {roomId}

            </p>

          </div>

        </div>

        {/* Right Section */}

        <div className="flex flex-wrap items-center gap-3">

          <div
            className={`rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
              socketConnected
                ? "bg-emerald-500/15 text-emerald-400"
                : "bg-yellow-500/15 text-yellow-300"
            }`}
          >
            {socketConnected ? "🟢 Connected" : "🟡 Connecting"}
          </div>
<button
  onClick={copyRoomLink}
  className={`flex items-center gap-2 rounded-xl border px-4 py-2 font-medium transition ${
    copied
      ? "border-emerald-500 bg-emerald-500/15 text-emerald-400"
      : "border-white/10 bg-slate-800 text-white hover:bg-slate-700"
  }`}
>
  {copied ? (
    <>
      <Check size={18} />
      Link Copied
    </>
  ) : (
    <>
      <Copy size={18} />
      Copy Invite
    </>
  )}
</button>

          <button
            onClick={leaveRoom}
            className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-red-600"
          >
            Leave
          </button>

        </div>

      </div>

    </header>
  );
}