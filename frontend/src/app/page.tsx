"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useGameStore } from "@/store/gameStore";

export default function HomePage() {
  const { playerClass } = useGameStore();

  return (
    <main className="relative min-h-screen bg-void overflow-x-hidden">
      {/* Background layers */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(rgba(0,245,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Radial glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen pt-20 pb-20">
        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6">
          <motion.div
            className="text-center max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Logo */}
            <motion.div
              className="mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="text-xs sm:text-sm tracking-[0.3em] text-neon-cyan opacity-70 font-mono uppercase block">
                ◆ Your Music. Your Legend. ◆
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-5xl sm:text-7xl md:text-8xl font-display font-black tracking-tight mb-8 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <span className="text-white">RESO</span>
              <span className="text-neon-cyan glow-cyan">N</span>
              <span className="text-white">A</span>
              <span className="text-neon-pink glow-pink">NCE</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-base sm:text-lg md:text-xl text-white/60 mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              A fantasy action RPG where your musical soul shapes your adventure.
              <br className="hidden sm:block" />
              Your playlists become power. Your genres become destiny.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Link href="/onboarding">
                <motion.button
                  className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-display font-bold text-xs sm:text-sm tracking-widest uppercase rounded transition-all hover:bg-neon-cyan/20 hover:shadow-[0_0_20px_rgba(0,245,255,0.5)]"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ⚡ Begin Journey
                </motion.button>
              </Link>

              <Link href="/game">
                <motion.button
                  className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-transparent border border-white/20 text-white/70 font-display font-bold text-xs sm:text-sm tracking-widest uppercase rounded transition-all hover:border-white/50 hover:text-white hover:bg-white/5"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ▶ Play Without Spotify
                </motion.button>
              </Link>
            </motion.div>

            {/* Class preview */}
            {playerClass && (
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 border border-neon-purple/50 rounded-full text-neon-purple/80 text-xs sm:text-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <span>✦ Returning as</span>
                <span className="font-bold text-neon-purple">{playerClass.name}</span>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* World previews section */}
        <motion.div
          className="w-full px-4 sm:px-6 mb-16"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <div className="max-w-5xl mx-auto">
            <h2 className="text-center text-lg sm:text-xl text-white/60 font-mono tracking-wider mb-8 uppercase">
              Choose Your World
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <WorldCard
                title="Neon Pulse City"
                subtitle="Rhythm Combat"
                description="A cyberpunk metropolis corrupted by distorted frequencies. Fast-paced combat with beat-synced abilities."
                color="cyan"
                icon="⚡"
                tags={["Combat", "Rhythm", "Cyberpunk"]}
              />
              <WorldCard
                title="Dreamveil Forest"
                subtitle="Emotional Exploration"
                description="A magical forest of fading harmony. Explore, solve melody puzzles, and restore lost spirits."
                color="dream"
                icon="🌿"
                tags={["Exploration", "Puzzles", "Fantasy"]}
              />
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center text-white/30 text-xs font-mono tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          RESONANCE v0.1.0 — EARLY ACCESS
        </motion.div>
      </div>
    </main>
  );
}

function WorldCard({
  title,
  subtitle,
  description,
  color,
  icon,
  tags,
}: {
  title: string;
  subtitle: string;
  description: string;
  color: "cyan" | "dream";
  icon: string;
  tags: string[];
}) {
  const isCyan = color === "cyan";
  const borderColor = isCyan ? "border-neon-cyan/30" : "border-dream-lavender/30";
  const accentColor = isCyan ? "text-neon-cyan" : "text-dream-lavender";
  const tagBg = isCyan ? "bg-neon-cyan/10 text-neon-cyan" : "bg-dream-lavender/10 text-dream-lavender";

  return (
    <motion.div
      className={`relative p-6 sm:p-8 border ${borderColor} rounded-lg bg-midnight/40 backdrop-blur-sm hover:bg-midnight/60 transition-all group cursor-pointer overflow-hidden`}
      whileHover={{ scale: 1.02, y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Subtle glow on hover */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg`}
        style={{
          background: isCyan
            ? "radial-gradient(ellipse at top left, rgba(0,245,255,0.06) 0%, transparent 70%)"
            : "radial-gradient(ellipse at top left, rgba(199,125,255,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10">
        <div className="text-4xl mb-4">{icon}</div>
        <div className={`text-xs font-mono tracking-widest ${accentColor} opacity-80 mb-2`}>{subtitle}</div>
        <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-3">{title}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-5">{description}</p>
        <div className="flex gap-2 flex-wrap">
          {tags.map((tag) => (
            <span key={tag} className={`text-xs px-3 py-1 rounded-full ${tagBg} font-mono`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ParticleField() {
  return null;
}
