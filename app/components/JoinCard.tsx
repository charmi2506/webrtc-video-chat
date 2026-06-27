"use client";

import { FormEvent } from "react";
import { ArrowRight } from "lucide-react";

interface JoinCardProps {
  roomId: string;
  setRoomId: (value: string) => void;
  joinRoom: (event: FormEvent<HTMLFormElement>) => void;
}

export default function JoinCard({
  roomId,
  setRoomId,
  joinRoom,
}: JoinCardProps) {
  return (
    <section className="mx-auto max-w-xl py-20">

      <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-2xl backdrop-blur-xl">

        <h2 className="text-3xl font-bold text-white">

          Join Existing Meeting

        </h2>

        <p className="mt-2 text-slate-400">

          Enter your meeting ID below.

        </p>

        <form
          onSubmit={joinRoom}
          className="mt-8 space-y-5"
        >

          <input
            value={roomId}
            onChange={(e) =>
              setRoomId(e.target.value)
            }
            placeholder="Meeting ID"
            className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-5 py-4 text-white outline-none transition focus:border-cyan-500"
          />

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-4 font-semibold text-white transition hover:scale-[1.02]"
          >
            Join Meeting

            <ArrowRight size={18} />

          </button>

        </form>

      </div>

    </section>
  );
}