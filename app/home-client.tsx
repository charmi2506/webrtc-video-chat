"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";

import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import FeatureGrid from "@/app/components/FeatureGrid";
import StatsSection from "@/app/components/StatsSection";
import Footer from "@/app/components/Footer";

export default function HomeClient() {
  const router = useRouter();

  const [roomId, setRoomId] = useState("");

  const createRoom = () => {
    router.push(`/room/${uuid()}`);
  };

  const joinRoom = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();

    if (!roomId.trim()) return;

    router.push(`/room/${roomId.trim()}`);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#0B1220] via-[#111827] to-[#020617] text-white">

      {/* Background Glow */}

      <div className="absolute left-[-80px] top-[-80px] h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl sm:h-80 sm:w-80 lg:h-96 lg:w-96" />

      <div className="absolute right-[-80px] top-20 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl sm:h-96 sm:w-96 lg:h-[28rem] lg:w-[28rem]" />

      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">

        <Navbar />

        <section className="py-6 sm:py-8 lg:py-10">
          <Hero
            createRoom={createRoom}
            roomId={roomId}
            setRoomId={setRoomId}
            joinRoom={() => joinRoom()}
          />
        </section>

        <section className="py-10 sm:py-14">
          <FeatureGrid />
        </section>

        <section className="py-8 sm:py-12">
          <StatsSection />
        </section>

        <Footer />

      </main>

    </div>
  );
}