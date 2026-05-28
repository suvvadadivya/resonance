"use client";

import { useEffect, useRef } from "react";
import { useGameStore } from "@/store/gameStore";

export default function GameCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const { playerClass } = useGameStore();

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const initGame = async () => {
      const Phaser = (await import("phaser")).default;
      const { default: GameConfig } = await import("@/game/config");
      const config = GameConfig(containerRef.current!, playerClass);
      gameRef.current = new Phaser.Game(config);
    };

    initGame();

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [playerClass]);

  return (
    <div
      id="game-container"
      ref={containerRef}
      className="w-full h-full"
      style={{ minHeight: "calc(100vh - 41px)" }}
    />
  );
}
