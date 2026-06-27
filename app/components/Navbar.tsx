"use client";

import { Video } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">

      {/* Logo */}

      <div className="flex items-center gap-3">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 shadow-lg">

          <Video className="h-6 w-6 text-white" />

        </div>

        <div>

          <h1 className="text-2xl font-bold tracking-tight text-white">

            WaveMeet

          </h1>

          <p className="text-xs text-slate-400">

            Secure Video Meetings

          </p>

        </div>

      </div>

      {/* Right Side */}

      {/* Right Side */}

<div className="hidden items-center gap-4 md:flex">

  <button className="rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-500 hover:text-white">
    Features
  </button>

  <button className="rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-500 hover:text-white">
    Documentation
  </button>

  <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2 text-sm font-semibold text-white transition hover:scale-105">
    Get Started
  </button>

</div>

    </nav>
  );
}