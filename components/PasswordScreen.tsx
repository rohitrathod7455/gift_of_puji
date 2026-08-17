"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, ArrowRight } from "lucide-react";

interface PasswordScreenProps {
  onUnlock: () => void;
}

export default function PasswordScreen({ onUnlock }: PasswordScreenProps) {
  const [password, setPassword] = useState("");
  const [isWrong, setIsWrong] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Autofocus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === "pikachu") {
      setIsWrong(false);
      setIsUnlocked(true);
      setTimeout(() => {
        onUnlock();
      }, 1000); // 1s transition delay for the unlocking visual
    } else {
      setIsWrong(true);
      // Reset shaking after animation finishes (500ms)
      setPassword("");
      inputRef.current?.focus();
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-black overflow-hidden select-none font-sans">


      {/* Floating purple & blue nebula ambient light */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Glassmorphic Panel Container with Shake Animation */}
      <motion.div
        animate={
          isUnlocked
            ? { scale: 0.95, opacity: 0 }
            : isWrong
            ? { x: [0, -10, 10, -10, 10, -5, 5, 0] }
            : { x: 0 }
        }
        transition={{
          x: { duration: 0.5, ease: "easeInOut" },
          scale: { duration: 0.8, ease: "easeInOut" },
          opacity: { duration: 0.8, ease: "easeInOut" },
        }}
        onAnimationComplete={() => {
          if (isWrong) setIsWrong(false);
        }}
        className="glass-panel w-full max-w-md mx-4 p-8 md:p-10 rounded-2xl flex flex-col items-center text-center z-10 backdrop-blur-xl border border-white/10"
      >
        {/* Animated Lock Icon */}
        <div className="relative mb-6">
          <motion.div
            animate={
              isUnlocked
                ? {
                    scale: [1, 1.2, 0.9],
                    backgroundColor: "rgba(16, 185, 129, 0.2)",
                    borderColor: "rgba(16, 185, 129, 0.4)",
                  }
                : isWrong
                ? {
                    x: [0, -5, 5, -5, 5, 0],
                    backgroundColor: "rgba(239, 68, 68, 0.15)",
                    borderColor: "rgba(239, 68, 68, 0.3)",
                  }
                : {}
            }
            transition={{ duration: 0.5 }}
            className={`w-16 h-16 rounded-full flex items-center justify-center border border-white/10 bg-white/5 transition-colors duration-300`}
          >
            {isUnlocked ? (
              <Unlock className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            ) : (
              <Lock
                className={`w-6 h-6 transition-colors duration-300 ${
                  isWrong ? "text-red-400" : "text-zinc-300"
                }`}
              />
            )}
          </motion.div>

          {/* Halo ring glow */}
          <span className="absolute -inset-1 rounded-full border border-white/5 pointer-events-none animate-ping opacity-25" />
        </div>

        {/* Text descriptions */}
        <h2 className="text-zinc-200 text-lg md:text-xl font-medium tracking-wide mb-2">
          Yeh jagah sirf apno ke liye hai... 💛
        </h2>
        <p className="text-zinc-500 text-xs md:text-sm tracking-normal max-w-[280px] mb-8 font-light leading-relaxed">
          Hint: Tum kaun ho meri zindagi mein? (lowercase mein likho)
        </p>

        {/* Form Input Section */}
        <form onSubmit={handleSubmit} className="w-full relative flex flex-col items-center">
          <div className="w-full relative">
            <input
              ref={inputRef}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter the secret word..."
              disabled={isUnlocked}
              className={`w-full py-3.5 pl-5 pr-12 bg-white/5 text-white border rounded-xl outline-none text-center text-sm md:text-base tracking-[0.2em] font-medium transition-all duration-300 placeholder:text-zinc-600 placeholder:tracking-normal placeholder:font-light ${
                isWrong
                  ? "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)] bg-red-950/10 focus:border-red-500"
                  : isUnlocked
                  ? "border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)] bg-emerald-950/10"
                  : "border-white/10 hover:border-white/20 focus:border-white/40 focus:bg-white/10"
              }`}
            />

            {/* Unlock Button Overlay */}
            <button
              type="submit"
              disabled={!password || isUnlocked}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 text-white disabled:opacity-0 disabled:pointer-events-none transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Feedback Messages */}
          <div className="h-6 mt-4">
            <AnimatePresence mode="wait">
              {isWrong && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-red-400 font-medium tracking-wide drop-shadow-[0_0_8px_rgba(248,113,113,0.3)]"
                >
                  The spell misfired. Try again.
                </motion.p>
              )}
              {isUnlocked && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-emerald-400 font-medium tracking-wide drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]"
                >
                  Unlocking the portal...
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
