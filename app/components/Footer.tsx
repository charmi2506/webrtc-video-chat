"use client";

import {
  Video,
  ShieldCheck,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 py-10">

      <div className="grid gap-10 md:grid-cols-3">

        {/* Logo */}

        <div>

          <div className="mb-4 flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500">

              <Video className="h-6 w-6 text-white" />

            </div>

            <div>

              <h2 className="text-xl font-bold text-white">
                WaveMeet
              </h2>

              <p className="text-sm text-slate-400">
                Secure Video Meetings
              </p>

            </div>

          </div>

          <p className="max-w-sm leading-7 text-slate-400">
            Modern WebRTC video conferencing built with
            Next.js, Socket.IO and WebRTC.
          </p>

        </div>

        {/* Features */}

        <div>

          <h3 className="mb-5 text-lg font-semibold text-white">
            Features
          </h3>

          <ul className="space-y-3 text-slate-400">

            <li>HD Video Meetings</li>

            <li>Live Chat</li>

            <li>Room Sharing</li>

            <li>Cross Platform</li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="mb-5 text-lg font-semibold text-white">
            Built With
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">

              <ShieldCheck
                className="text-cyan-400"
                size={18}
              />

              <span className="text-slate-400">
                Secure WebRTC
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Mail
                className="text-cyan-400"
                size={18}
              />

              <span className="text-slate-400">
                WaveMeet Platform
              </span>

            </div>

          </div>

        </div>

      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">

        © 2026 WaveMeet • Built using Next.js, WebRTC & Socket.IO

      </div>

    </footer>
  );
}