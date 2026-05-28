"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useGameStore } from "@/store/gameStore";

export default function HomePage() {
  const { playerClass } = useGameStore();

  return (
    <main className="relative min-h-screen bg-void overflow-hidden flex flex-col items-center justify-center">
      {/* Animated background grid */}
      <div
        className="absolute inset-0 bg-neon-grid bg-grid opacity-30"
        style={{ backgroundSize: "40px 40px" }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />

      {/* Floating particles */}
      <ParticleField />

      {/* Hero content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Logo */}
        <motion.div
          className="mb-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="text-xs tracking-[0.4em] text-neon-cyan/70 font-mono uppercase">
            ◆ Your Music. Your Legend. ◆
          </span>
        </motion.div>

        <motion.h1
          className="text-7xl md:text-9xl font-display font-black tracking-tight mb-6"
          style={{ fontFamily: "var(--font-display)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-white">RESO</span>
          <span className="text-neon-cyan glow-cyan">N</span>
          <span className="text-white">A</span>
          <span className="text-neon-pink glow-pink">NCE</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          A fantasy action RPG where your musical soul shapes your adventure.
          Your playlists become power. Your genres become destiny.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/onboarding">
            <motion.button
              className="relative px-10 py-4 bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-display font-bold text-sm tracking-widest uppercase rounded border-glow-cyan hover:bg-neon-cyan/20 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">⚡ Begin Journey</span>
            </motion.button>
          </Link>

          <Link href="/game">
            <motion.button
              className="px-10 py-4 bg-transparent border border-white/20 text-white/70 font-display font-bold text-sm tracking-widest uppercase rounded hover:border-white/50 hover:text-white transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              ▶ Play Without Spotify
            </motion.button>
          </Link>
        </motion.div>

        {/* Class preview if already onboarded */}
        {playerClass && (
          <motion.div
            className="mt-8 inline-flex items-center gap-2 px-4 py-2 border border-neon-purple/50 rounded-full text-neon-purple/80 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span>✦ Returning as</span>
            <span className="font-bold text-neon-purple">{playerClass.name}</span>
          </motion.div>
        )}
      </motion.div>

      {/* World previews */}
      <motion.div
        className="relative z-10 mt-20 w-full max-w-5xl px-6 grid grid-cols-1 md:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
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
      </motion.div>

      {/* Footer */}
      <motion.div
        className="relative z-10 mt-16 text-white/30 text-xs font-mono tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        RESONANCE v0.1.0 — EARLY ACCESS
      </motion.div>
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
      className={`relative p-6 border ${borderColor} rounded-lg bg-midnight/60 backdrop-blur-sm hover:bg-midnight/80 transition-all group cursor-pointer overflow-hidden`}
      whileHover={{ scale: 1.02, y: -4 }}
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
        <div className="text-3xl mb-3">{icon}</div>
        <div className={`text-xs font-mono tracking-widest ${accentColor} mb-1`}>{subtitle}</div>
        <h3 className="text-xl font-display font-bold text-white mb-2">{title}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-4">{description}</p>
        <div className="flex gap-2 flex-wrap">
          {tags.map((tag) => (
            <span key={tag} className={`text-xs px-2 py-1 rounded-full ${tagBg} font-mono`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ParticleField() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 3,
    color: Math.random() > 0.5 ? "var(--neon-cyan)" : "var(--dream-lavender)",
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
