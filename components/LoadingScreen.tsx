"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const FAIRY_COLORS = [
  "from-pink-300 to-rose-400",
  "from-violet-300 to-purple-400",
  "from-amber-200 to-yellow-400",
  "from-cyan-300 to-sky-400",
  "from-emerald-300 to-teal-400",
  "from-fuchsia-300 to-pink-500",
  "from-orange-300 to-amber-400",
  "from-blue-300 to-indigo-400",
];

const LOADING_PHASES = [
  { text: "✨ Sprinkling fairy dust...", icon: "✨" },
  { text: "🌙 Painting the moon gold...", icon: "🌙" },
  { text: "🦋 Waking the butterflies...", icon: "🦋" },
  { text: "🌸 Blooming enchanted roses...", icon: "🌸" },
  { text: "⭐ Lighting every star...", icon: "⭐" },
  { text: "🪄 Casting the birthday spell...", icon: "🪄" },
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [orbs, setOrbs] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);
  const [mounted, setMounted] = useState(false);

  // Generate all random values ONLY on the client after mount — prevents hydration mismatch
  useEffect(() => {
    setMounted(true);

    const generatedParticles: Particle[] = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: 5 + Math.random() * 90,
      top: 5 + Math.random() * 90,
      size: Math.random() * 7 + 3,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      color: FAIRY_COLORS[Math.floor(Math.random() * FAIRY_COLORS.length)],
    }));
    setParticles(generatedParticles);

    const generatedOrbs = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      size: 60 + Math.random() * 120,
      delay: Math.random() * 3,
    }));
    setOrbs(generatedOrbs);
  }, []);

  // Progress counter
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 3) + 1);
      });
    }, 65);
    return () => clearInterval(interval);
  }, []);

  // Cycle through fairy-tale loading phases
  useEffect(() => {
    const phaseCount = LOADING_PHASES.length;
    const phaseInterval = setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % phaseCount);
    }, 1400);
    return () => clearInterval(phaseInterval);
  }, []);

  // Trigger completion
  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 900);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  const currentPhase = LOADING_PHASES[phaseIndex];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden select-none" style={{ background: "linear-gradient(135deg, #0d0221 0%, #1a0533 25%, #0c1445 50%, #1a0533 75%, #0d0221 100%)" }}>

      {/* Google Fonts + keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Nunito:wght@300;400;600&display=swap');

        .fairy-title { font-family: 'Cinzel Decorative', cursive; }
        .fairy-body  { font-family: 'Nunito', sans-serif; }

        @keyframes fairy-float {
          0%, 100% { transform: translateY(0px) scale(1) rotate(0deg); opacity: 0.4; }
          33%       { transform: translateY(-20px) scale(1.3) rotate(8deg); opacity: 1; }
          66%       { transform: translateY(-10px) scale(0.9) rotate(-5deg); opacity: 0.7; }
        }
        @keyframes orb-pulse {
          0%, 100% { transform: scale(1); opacity: 0.07; }
          50%       { transform: scale(1.15); opacity: 0.14; }
        }
        @keyframes shimmer-bar {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes star-twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50%       { opacity: 1; transform: scale(1.2); }
        }
        @keyframes rainbow-glow {
          0%   { filter: drop-shadow(0 0 12px #f472b6); }
          25%  { filter: drop-shadow(0 0 12px #a78bfa); }
          50%  { filter: drop-shadow(0 0 12px #34d399); }
          75%  { filter: drop-shadow(0 0 12px #fbbf24); }
          100% { filter: drop-shadow(0 0 12px #f472b6); }
        }
        @keyframes wand-spin {
          0%   { transform: rotate(-15deg) scale(1); }
          50%  { transform: rotate(15deg) scale(1.1); }
          100% { transform: rotate(-15deg) scale(1); }
        }

        .fairy-sparkle { animation: fairy-float var(--dur, 4s) var(--delay, 0s) infinite ease-in-out; }
        .orb-float    { animation: orb-pulse var(--dur, 6s) var(--delay, 0s) infinite ease-in-out; }
        .star-twinkle { animation: star-twinkle var(--dur, 2s) var(--delay, 0s) infinite ease-in-out; }
        .wand-anim    { animation: wand-spin 3s ease-in-out infinite; }
        .rainbow-icon { animation: rainbow-glow 3s linear infinite; }

        .shimmer-progress {
          background: linear-gradient(
            90deg,
            #f472b6 0%, #a78bfa 20%, #60a5fa 35%, #34d399 50%,
            #fbbf24 65%, #f97316 80%, #f472b6 100%
          );
          background-size: 200% auto;
          animation: shimmer-bar 2s linear infinite;
        }
      `}} />

      {/* ── Deep background ambient orbs (client-only) ── */}
      {mounted && orbs.map((orb) => (
        <div
          key={orb.id}
          className="absolute rounded-full pointer-events-none orb-float"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, ${
              ["rgba(244,114,182,0.5)", "rgba(167,139,250,0.5)", "rgba(96,165,250,0.5)",
               "rgba(52,211,153,0.5)", "rgba(251,191,36,0.5)", "rgba(249,115,22,0.5)"][orb.id % 6]
            }, transparent 70%)`,
            "--dur": `${6 + orb.delay * 2}s`,
            "--delay": `${orb.delay}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* ── Floating fairy sparkles (client-only) ── */}
      {mounted && particles.map((p) => (
        <div
          key={p.id}
          className={`absolute rounded-full bg-gradient-to-br ${p.color} fairy-sparkle pointer-events-none`}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: `0 0 ${p.size * 2}px currentColor`,
            "--dur": `${p.duration}s`,
            "--delay": `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* ── Static corner star decorations ── */}
      {["top-6 left-8", "top-6 right-8", "bottom-6 left-8", "bottom-6 right-8"].map((pos, i) => (
        <div key={i} className={`absolute ${pos} text-2xl star-twinkle`} style={{ "--dur": `${2 + i * 0.4}s`, "--delay": `${i * 0.5}s` } as React.CSSProperties}>
          {["✦", "✧", "✦", "✧"][i]}
        </div>
      ))}

      {/* ── Main content card ── */}
      <div className="relative flex flex-col items-center z-20 px-8 w-full max-w-sm">

        {/* Glowing card backdrop */}
        <div
          className="absolute -inset-8 rounded-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, rgba(167,139,250,0.08) 0%, rgba(244,114,182,0.05) 50%, transparent 80%)" }}
        />

        {/* Magic wand icon */}
        <div className="mb-6 wand-anim rainbow-icon text-5xl">🪄</div>

        {/* Title */}
        <h1 className="fairy-title text-center text-white mb-1 leading-tight"
          style={{ fontSize: "clamp(1.1rem, 4vw, 1.5rem)", textShadow: "0 0 30px rgba(244,114,182,0.6), 0 0 60px rgba(167,139,250,0.4)" }}
        >
          Once Upon a Birthday
        </h1>

        <p className="fairy-body text-center mb-10 font-light"
          style={{ color: "rgba(196,181,253,0.7)", fontSize: "0.75rem", letterSpacing: "0.18em" }}
        >
          A magical world is awakening...
        </p>

        {/* Animated progress number */}
        <div
          className="fairy-title mb-6 tabular-nums"
          style={{
            fontSize: "clamp(3.5rem, 15vw, 6rem)",
            background: "linear-gradient(135deg, #f9a8d4 0%, #c084fc 40%, #60a5fa 70%, #34d399 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
            filter: "drop-shadow(0 0 20px rgba(192,132,252,0.4))",
          }}
        >
          {progress}%
        </div>

        {/* Colourful shimmer progress bar */}
        <div className="w-full h-2.5 rounded-full overflow-hidden mb-6"
          style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <motion.div
            className="h-full rounded-full shimmer-progress"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.3 }}
            style={{ boxShadow: "0 0 12px rgba(244,114,182,0.7)" }}
          />
        </div>

        {/* Cycling fairy-tale phase text */}
        <div className="h-8 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={phaseIndex}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.45 }}
              className="fairy-body text-center font-semibold"
              style={{ color: "rgba(253,224,201,0.9)", fontSize: "0.85rem", letterSpacing: "0.05em", textShadow: "0 0 12px rgba(251,191,36,0.35)" }}
            >
              {currentPhase.text}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Bottom whisper */}
        <p className="fairy-body mt-8 text-center"
          style={{ color: "rgba(148,163,184,0.35)", fontSize: "0.6rem", letterSpacing: "0.35em", textTransform: "uppercase" }}
        >
          where every wish comes true
        </p>
      </div>
    </div>
  );
}
