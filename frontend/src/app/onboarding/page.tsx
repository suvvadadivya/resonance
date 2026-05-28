"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { generateClassFromGenres } from "@/lib/classGenerator";
import { PLAYER_CLASSES } from "@/lib/constants";

type Step = "welcome" | "spotify" | "analyzing" | "result" | "manual";

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>("welcome");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const { setPlayerClass, setAura } = useGameStore();
  const router = useRouter();

  const handleSpotifyConnect = async () => {
    setStep("analyzing");
    // Simulate Spotify data fetch + class generation
    // In production: window.location.href = '/api/auth/signin?provider=spotify'
    await new Promise((r) => setTimeout(r, 2500));
    const generatedClass = generateClassFromGenres(["electronic", "synthwave"]);
    setPlayerClass(generatedClass);
    setAura(generatedClass.aura);
    setStep("result");
  };

  const handleManualSelect = (genres: string[]) => {
    const generatedClass = generateClassFromGenres(genres);
    setPlayerClass(generatedClass);
    setAura(generatedClass.aura);
    setStep("result");
  };

  const handleEnterGame = () => {
    router.push("/game");
  };

  return (
    <main className="min-h-screen bg-void flex items-center justify-center px-4">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,245,255,0.15), transparent)",
        }}
      />

      <AnimatePresence mode="wait">
        {step === "welcome" && (
          <WelcomeStep
            key="welcome"
            onSpotify={() => setStep("spotify")}
            onManual={() => setStep("manual")}
          />
        )}
        {step === "spotify" && (
          <SpotifyStep key="spotify" onConnect={handleSpotifyConnect} onBack={() => setStep("welcome")} />
        )}
        {step === "analyzing" && <AnalyzingStep key="analyzing" />}
        {step === "result" && <ResultStep key="result" onEnter={handleEnterGame} />}
        {step === "manual" && (
          <ManualStep
            key="manual"
            selectedGenres={selectedGenres}
            onToggleGenre={(g) =>
              setSelectedGenres((prev) =>
                prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
              )
            }
            onConfirm={() => handleManualSelect(selectedGenres)}
            onBack={() => setStep("welcome")}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function WelcomeStep({
  onSpotify,
  onManual,
}: {
  onSpotify: () => void;
  onManual: () => void;
}) {
  return (
    <motion.div
      className="text-center max-w-lg"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
    >
      <div className="text-5xl mb-6">🎵</div>
      <h1 className="text-4xl font-display font-black text-white mb-4">
        Discover Your <span className="text-neon-cyan glow-cyan">Class</span>
      </h1>
      <p className="text-white/60 mb-8 leading-relaxed">
        Your music taste shapes who you are in Resonance. Connect Spotify to generate
        your unique class, aura, and world affinity — or choose your genres manually.
      </p>
      <div className="flex flex-col gap-4">
        <motion.button
          onClick={onSpotify}
          className="w-full py-4 bg-[#1DB954]/20 border border-[#1DB954] text-[#1DB954] font-bold tracking-wider rounded-lg hover:bg-[#1DB954]/30 transition-all flex items-center justify-center gap-3"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <SpotifyIcon />
          Connect with Spotify
        </motion.button>
        <button
          onClick={onManual}
          className="w-full py-3 text-white/50 text-sm hover:text-white/80 transition-colors"
        >
          Choose genres manually →
        </button>
      </div>
    </motion.div>
  );
}

function SpotifyStep({ onConnect, onBack }: { onConnect: () => void; onBack: () => void }) {
  return (
    <motion.div
      className="text-center max-w-lg"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
    >
      <div className="p-6 border border-white/10 rounded-xl bg-midnight/60 backdrop-blur mb-6">
        <p className="text-white/50 text-sm mb-3">Resonance will read:</p>
        <ul className="text-left space-y-2 text-sm text-white/70">
          {["Your top genres", "Your top artists (names only)", "Your listening patterns"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="text-neon-green">✓</span> {item}
            </li>
          ))}
        </ul>
        <p className="text-white/30 text-xs mt-3">We never access your playlists, private data, or listen history in detail.</p>
      </div>
      <motion.button
        onClick={onConnect}
        className="w-full py-4 bg-[#1DB954] text-black font-bold tracking-wider rounded-lg hover:bg-[#1DB954]/90 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Authorize &amp; Generate Class
      </motion.button>
      <button onClick={onBack} className="mt-4 text-white/30 text-sm hover:text-white/60 transition-colors">
        ← Go back
      </button>
    </motion.div>
  );
}

function AnalyzingStep() {
  const steps = [
    "Analyzing your top genres...",
    "Mapping sonic frequencies...",
    "Consulting the resonance matrix...",
    "Forging your class...",
  ];
  const [currentStep] = useState(0);

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-20 h-20 border-2 border-neon-cyan/30 border-t-neon-cyan rounded-full mx-auto mb-8"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <motion.p
        key={currentStep}
        className="text-neon-cyan font-mono text-lg"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {steps[currentStep]}
      </motion.p>
    </motion.div>
  );
}

function ResultStep({ onEnter }: { onEnter: () => void }) {
  const { playerClass } = useGameStore();
  if (!playerClass) return null;

  return (
    <motion.div
      className="text-center max-w-md"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <motion.div
        className="text-6xl mb-4"
        animate={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {playerClass.icon}
      </motion.div>
      <div className="text-neon-cyan/70 font-mono text-xs tracking-widest mb-2">CLASS ASSIGNED</div>
      <h2 className="text-4xl font-display font-black text-white mb-2">{playerClass.name}</h2>
      <p className="text-neon-cyan font-mono text-sm mb-4">{playerClass.affinity} Affinity</p>
      <p className="text-white/60 text-sm leading-relaxed mb-6">{playerClass.description}</p>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {playerClass.abilities.map((ability) => (
          <span key={ability} className="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-xs font-mono rounded-full">
            {ability}
          </span>
        ))}
      </div>

      <motion.button
        onClick={onEnter}
        className="w-full py-4 bg-neon-cyan/20 border border-neon-cyan text-neon-cyan font-display font-bold tracking-widest uppercase rounded-lg border-glow-cyan hover:bg-neon-cyan/30 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        ⚡ Enter Resonance
      </motion.button>
    </motion.div>
  );
}

const GENRES = [
  { id: "electronic", label: "⚡ Electronic", color: "cyan" },
  { id: "hiphop", label: "🎤 Hip-Hop", color: "pink" },
  { id: "indie", label: "🌿 Indie", color: "dream" },
  { id: "rock", label: "🎸 Rock", color: "yellow" },
  { id: "lofi", label: "☁️ Lo-Fi", color: "mint" },
  { id: "pop", label: "✨ Pop", color: "rose" },
  { id: "classical", label: "🎻 Classical", color: "gold" },
  { id: "metal", label: "🔥 Metal", color: "orange" },
  { id: "jazz", label: "🎷 Jazz", color: "purple" },
  { id: "ambient", label: "🌌 Ambient", color: "dream" },
];

function ManualStep({
  selectedGenres,
  onToggleGenre,
  onConfirm,
  onBack,
}: {
  selectedGenres: string[];
  onToggleGenre: (g: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <motion.div
      className="text-center max-w-lg"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
    >
      <h2 className="text-3xl font-display font-bold text-white mb-2">Pick Your Genres</h2>
      <p className="text-white/50 text-sm mb-8">Select the music you love. Choose at least one.</p>
      <div className="grid grid-cols-2 gap-3 mb-8">
        {GENRES.map((genre) => {
          const selected = selectedGenres.includes(genre.id);
          return (
            <motion.button
              key={genre.id}
              onClick={() => onToggleGenre(genre.id)}
              className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                selected
                  ? "border-neon-cyan bg-neon-cyan/20 text-neon-cyan"
                  : "border-white/10 bg-midnight/40 text-white/60 hover:border-white/30"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {genre.label}
            </motion.button>
          );
        })}
      </div>
      <motion.button
        onClick={onConfirm}
        disabled={selectedGenres.length === 0}
        className="w-full py-4 bg-neon-cyan/20 border border-neon-cyan text-neon-cyan font-display font-bold tracking-widest uppercase rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neon-cyan/30 transition-all"
        whileHover={selectedGenres.length > 0 ? { scale: 1.02 } : {}}
      >
        Generate My Class
      </motion.button>
      <button onClick={onBack} className="mt-4 text-white/30 text-sm hover:text-white/60 transition-colors">
        ← Go back
      </button>
    </motion.div>
  );
}

function SpotifyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}
