"use client";

import {
  ShieldCheck,
  Video,
  MessageSquare,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Video,
    title: "HD Meetings",
    description:
      "Crystal clear video powered by WebRTC.",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description:
      "Instant messaging during meetings.",
  },
  {
    icon: Users,
    title: "Multi User",
    description:
      "Invite teammates with one click.",
  },
  {
    icon: ShieldCheck,
    title: "Secure",
    description:
      "Private room-based communication.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="py-20">

      <div className="mb-12 text-center">

        <h2 className="text-4xl font-bold text-white">

          Why WaveMeet?

        </h2>

        <p className="mt-4 text-slate-400">

          Everything you need for modern online meetings.

        </p>

      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        {features.map((feature) => {

          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition hover:-translate-y-2 hover:border-cyan-500/40"
            >

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500">

                <Icon className="h-7 w-7 text-white" />

              </div>

              <h3 className="text-xl font-semibold text-white">

                {feature.title}

              </h3>

              <p className="mt-3 leading-7 text-slate-400">

                {feature.description}

              </p>

            </div>
          );
        })}

      </div>

    </section>
  );
}