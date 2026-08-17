"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function CakeScene() {
  const [isLit, setIsLit] = useState(true);
  const [smokeParticles, setSmokeParticles] = useState<{ id: number; left: string; x: number; y: number }[]>([]);
  const [typedText, setTypedText] = useState("");
  const [wishText, setWishText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [wishSubmitted, setWishSubmitted] = useState(false);
  const [showWishInput, setShowWishInput] = useState(false);
  const fullMessage = "Happy Birthday Pujiii! ✨🎂✨";

  // Typewriter effect triggered once candles are blown out
  useEffect(() => {
    if (!isLit) {
      let index = 0;
      const interval = setInterval(() => {
        setTypedText(fullMessage.slice(0, index + 1));
        index++;
        if (index >= fullMessage.length) {
          clearInterval(interval);
          // Reveal wish form after a short delay
          setTimeout(() => {
            setShowWishInput(true);
          }, 1500);
        }
      }, 80);
      return () => clearInterval(interval);
    }
  }, [isLit]);

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText.trim()) return;

    setIsSubmitting(true);
    try {
      // Save locally to localStorage as a backup
      if (typeof window !== "undefined") {
        localStorage.setItem("didi_wish", wishText.trim());
      }

      // Send to server API route
      await fetch("/api/wish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ wish: wishText.trim() }),
      });

      setWishSubmitted(true);
    } catch (err) {
      console.error("Failed to submit wish:", err);
      // Still show success to the user to prevent breaking flow
      setWishSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBlowOut = () => {
    if (!isLit) return;
    setIsLit(false);

    // Spawn smoke particles
    const generatedSmoke = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${40 + Math.random() * 20}%`, // center around candles
      x: (Math.random() - 0.5) * 80,
      y: -60 - Math.random() * 80,
    }));
    setSmokeParticles(generatedSmoke);

    // Trigger massive celebratory confetti blasts
    // Center blast
    confetti({
      particleCount: 160,
      spread: 80,
      origin: { y: 0.6 }
    });

    // Left side blast
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.65 }
      });
    }, 250);

    // Right side blast
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.65 }
      });
    }, 400);

    // Dynamic sparks
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { y: 0.5 }
      });
    }, 700);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 z-20 w-full">
      
      {/* Inline flickering styles for the candles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes flame-flicker {
          0%, 100% { transform: scale(1) rotate(-1.5deg); opacity: 0.9; }
          50% { transform: scale(1.08) rotate(1.5deg); opacity: 1; filter: drop-shadow(0 0 14px rgba(251,146,60,0.85)); }
        }
        .animate-flicker {
          animation: flame-flicker 0.15s infinite alternate ease-in-out;
        }
      `}} />

      {/* Main Glassmorphic Cake Container Card */}
      <div className="glass-panel w-full max-w-lg p-8 md:p-12 rounded-3xl flex flex-col items-center border border-white/10 backdrop-blur-xl relative">
        
        {/* Glow backdrop lights */}
        <div className="absolute -inset-4 bg-radial from-pink-500/5 to-transparent blur-3xl pointer-events-none rounded-3xl" />
        
        {/* Interaction helper text */}
        <p className={`text-xs md:text-sm tracking-[0.25em] uppercase font-light mb-16 text-center transition-colors duration-500 ${isLit ? "text-amber-400/80 animate-pulse" : "text-zinc-500"}`}>
          {isLit ? "Tap the cake to blow out the candles" : "Let the celebration begin"}
        </p>

        {/* Interactive Cake Area wrapper */}
        <div 
          onClick={handleBlowOut}
          className={`relative flex flex-col items-center cursor-pointer transition-transform duration-500 ${isLit ? "hover:scale-[1.03] active:scale-95" : ""}`}
        >
          {/* Candles Layout */}
          <div className="relative w-24 h-12 flex justify-between px-3 z-20">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="relative w-2 h-10 bg-gradient-to-t from-amber-200 to-amber-400 rounded-sm shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                {/* Red stripe detail */}
                <div className="absolute inset-0 bg-red-400/25 skew-y-12 pointer-events-none" />
                
                {/* Glowing Flame */}
                <AnimatePresence>
                  {isLit && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 w-3.5 h-6 bg-gradient-to-t from-red-600 via-orange-400 to-yellow-200 rounded-b-sm rounded-t-full origin-bottom animate-flicker shadow-[0_0_12px_rgba(251,146,60,0.6)]"
                    />
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Extinguish Smoke Particles */}
            {smokeParticles.map((sp) => (
              <motion.div
                key={sp.id}
                initial={{ opacity: 0.8, scale: 0.8, x: 0, y: 0 }}
                animate={{ opacity: 0, scale: 2.2, x: sp.x, y: sp.y }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="absolute w-3.5 h-3.5 rounded-full bg-zinc-300/20 blur-[2px] pointer-events-none"
                style={{
                  left: sp.left,
                  top: "-15px",
                }}
              />
            ))}
          </div>

          {/* Cake Tiers Stack */}
          <div className="flex flex-col items-center z-10">
            {/* Tier 1 (Top) */}
            <div className="w-24 h-10 bg-gradient-to-b from-violet-500/80 to-fuchsia-500/80 border border-white/10 rounded-t-lg shadow-lg relative overflow-hidden flex items-end justify-center">
              {/* Frosting Drips */}
              <div className="absolute top-0 left-0 right-0 h-3 bg-white/20 rounded-b-md blur-[0.5px]" />
              {/* Decorative pearl stars */}
              <div className="flex gap-2 mb-1.5 opacity-60">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </div>
            </div>

            {/* Tier 2 (Middle) */}
            <div className="w-36 h-12 bg-gradient-to-b from-fuchsia-500/80 to-pink-500/80 border border-white/10 rounded-t-lg shadow-lg relative overflow-hidden flex items-end justify-center">
              <div className="absolute top-0 left-0 right-0 h-3.5 bg-white/20 rounded-b-md blur-[0.5px]" />
              <div className="flex gap-4 mb-2 opacity-60">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </div>
            </div>

            {/* Tier 3 (Bottom) */}
            <div className="w-48 h-14 bg-gradient-to-b from-pink-500/80 to-purple-600/80 border border-white/10 rounded-t-lg shadow-lg relative overflow-hidden flex items-end justify-center">
              <div className="absolute top-0 left-0 right-0 h-4 bg-white/20 rounded-b-md blur-[0.5px]" />
              <div className="flex gap-5 mb-2 opacity-60">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </div>
            </div>
          </div>

          {/* Pedestal Stand */}
          <div className="flex flex-col items-center">
            {/* Stand Plate */}
            <div className="w-56 h-3 bg-white/25 rounded-full border border-white/15 shadow-[0_4px_12px_rgba(255,255,255,0.05)] backdrop-blur-md" />
            {/* Stand Column */}
            <div className="w-7 h-7 bg-white/15 border-x border-white/10" />
            {/* Stand Base */}
            <div className="w-24 h-2.5 bg-white/20 border border-white/15 rounded-full" />
          </div>
        </div>

        {/* Happy Birthday Message Display */}
        <div className="mt-16 flex flex-col items-center justify-center w-full">
          <AnimatePresence mode="wait">
            {!isLit && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                className="text-center w-full flex flex-col items-center"
              >
                <h1 className="text-3xl md:text-4xl font-extralight tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-pink-400 to-violet-400 drop-shadow-[0_0_15px_rgba(244,114,182,0.45)]">
                  {typedText}
                </h1>
                
                {/* Glowing subtitle */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.2, duration: 1 }}
                  className="text-[10px] md:text-xs text-zinc-400 tracking-[0.35em] uppercase font-light mt-4"
                >
                   May this year bring you endless joy, Didi
                </motion.p>

                {/* Make a Wish Box */}
                <AnimatePresence>
                  {showWishInput && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="mt-10 p-5 rounded-2xl bg-white/5 border border-white/10 w-full max-w-sm flex flex-col items-center shadow-[inset_0_0_12px_rgba(255,255,255,0.02)]"
                    >
                      <h3 className="text-zinc-300 font-mono text-xs tracking-[0.2em] uppercase mb-4 text-center font-medium animate-pulse">
                        Close your eyes & make a wish
                      </h3>
                      
                      {!wishSubmitted ? (
                        <form onSubmit={handleWishSubmit} className="w-full flex flex-col items-center">
                          <textarea
                            value={wishText}
                            onChange={(e) => setWishText(e.target.value)}
                            placeholder="Type your wish here..."
                            className="w-full h-20 bg-black/50 border border-white/10 rounded-xl p-3 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-pink-500/40 focus:shadow-[0_0_10px_rgba(236,72,153,0.15)] transition-all duration-300 resize-none font-sans"
                            maxLength={400}
                            required
                          />
                          
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-4 px-5 py-2 bg-gradient-to-r from-pink-500/70 to-purple-600/70 hover:from-pink-500 hover:to-purple-600 text-white rounded-lg font-mono text-[10px] tracking-widest uppercase font-medium shadow-[0_0_10px_rgba(236,72,153,0.15)] hover:shadow-[0_0_15px_rgba(236,72,153,0.3)] transition-all duration-300 active:scale-95 disabled:opacity-50 cursor-pointer"
                          >
                            {isSubmitting ? "Sending..." : "Send it to the stars"}
                          </button>
                        </form>
                      ) : (
                        <motion.div
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-center py-2"
                        >
                          <p className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-400 font-mono text-[10px] tracking-widest uppercase leading-relaxed">
                            Your wish has been sent to the stars 💫
                          </p>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
