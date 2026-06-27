"use client";

import {
  Video,
  Users,
  ShieldCheck,
  Globe,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "1000+",
    title: "Meetings Created",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Video,
    number: "HD",
    title: "Video Quality",
    color: "from-violet-500 to-indigo-500",
  },
  {
    icon: ShieldCheck,
    number: "100%",
    title: "Secure Rooms",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: Globe,
    number: "24/7",
    title: "Available",
    color: "from-orange-500 to-pink-500",
  },
];

export default function StatsSection() {
  return (
    <section className="py-20">

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="group rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-3 hover:border-cyan-500/50"
            >

              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
              >

                <Icon className="h-8 w-8 text-white" />

              </div>

              <h2 className="text-4xl font-bold text-white">

                {item.number}

              </h2>

              <p className="mt-3 text-slate-400">

                {item.title}

              </p>

            </div>

          );
        })}

      </div>

    </section>
  );
}