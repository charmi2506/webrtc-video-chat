"use client";

import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface HeroProps {
  createRoom: () => void;
  roomId: string;
  setRoomId: (value: string) => void;
  joinRoom: () => void;
}
export default function Hero({
  createRoom,
  roomId,
  setRoomId,
  joinRoom,
}: HeroProps) {
  return (
    <section className="grid items-center gap-12 py-12 lg:grid-cols-2">

      {/* Left */}

      <div>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">

          <Sparkles size={16} />

          Modern WebRTC Platform

        </div>

        <h1 className="text-5xl font-extrabold leading-tight text-white lg:text-7xl">

          Meet.

          <br />

          Connect.

          <br />

          <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">

            Collaborate.

          </span>

        </h1>

        <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">

          WaveMeet lets you create secure HD meetings instantly using
          WebRTC and Socket.IO. Fast, lightweight and built for seamless
          collaboration.

        </p>

        <div className="mt-10 flex flex-wrap gap-4">

          <button
            onClick={createRoom}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-7 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
          >
            Start Meeting

            <ArrowRight size={18} />
          </button>

          <div className="flex items-center gap-2 text-slate-400">

            <ShieldCheck
              size={20}
              className="text-emerald-400"
            />

            End-to-end secure signaling

          </div>

        </div>

      </div>

      {/* Right */}
      {/* Right */}

<div className="flex items-center justify-center">

  <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-2xl backdrop-blur-xl">

    <h2 className="text-3xl font-bold text-white">
      Join Existing Meeting
    </h2>

    <p className="mt-2 text-slate-400">
      Enter your meeting ID below.
    </p>

    <div className="mt-8">

     <input
  value={roomId}
  onChange={(e) => setRoomId(e.target.value)}
  placeholder="Meeting ID"
        className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-5 py-4 text-white outline-none transition focus:border-cyan-500"
      />

      <button
  onClick={joinRoom}
        className="mt-5 w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-4 text-lg font-semibold text-white transition hover:scale-[1.02]"
      >
        Join Meeting
      </button>

    </div>

    <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">

      <p className="text-sm text-cyan-300">
        Have a meeting code?
      </p>

      <p className="mt-2 text-sm text-slate-400">
        Enter the room ID shared by your host to join instantly.
      </p>

    </div>

  </div>

</div>

    </section>
  );
}