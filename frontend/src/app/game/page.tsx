"use client";

import dynamic from "next/dynamic";
import { useGameStore } from "@/store/gameStore";
import { motion } from "framer-motion";
import Link from "next/link";

// Phaser must be client-side only
const GameCanvas = dynamic(() => import("@/components/game/GameCanvas"), {
  ssr: false,
  loading: () => <GameLoadingScreen />,
});

export default function GamePage() {
  const { playerClass } = useGameStore();

  return (
    <main className="min-h-screen bg-void flex flex-col">
      {/* Game HUD Header */}
      <header className="relative z-50 flex items-center justify-between px-4 py-2 bg-void/80 backdrop-blur border-b border-white/5">
        <Link href="/" className="text-white/30 hover:text-white/60 text-xs font-mono transition-colors">
          ← RESONANCE
        </Link>
        {playerClass && (
          <div className="flex items-center gap-2 text-xs font-mono text-neon-cyan/60">
            <span>{playerClass.icon}</span>
            <span>{playerClass.name}</span>
          </div>
        )}
        <div className="text-white/20 text-xs font-mono">v0.1.0</div>
      </header>

      {/* Game Canvas */}
      <div className="flex-1 relative">
        <GameCanvas />
      </div>
    </main>
  );
}

function GameLoadingScreen() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-void">
      <motion.div
        className="w-16 h-16 border-2 border-neon-cyan/20 border-t-neon-cyan rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <p className="mt-6 text-neon-cyan/60 font-mono text-sm tracking-widest">LOADING ENGINE...</p>
    </div>
  );
}
