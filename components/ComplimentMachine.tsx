"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function ComplimentMachine() {
  const [compliment, setCompliment] = useState("");
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const compliments = [
    "You have the kind of laugh that makes everyone else start laughing.",
    "ummm ... Bheege hoth teree... Pyaasa dil mera...😂",
    "jbse tum mili ho meri zindagi ko Disha mil gayi hai...",
    "You're divine from my frame of reference... and I love the way you make me feel when I'm around you.",
    "There is a quiet magic in the way you care about the little things.",
    "I like the way you breathe Cherry..."
  ];

  const handlePress = (e: React.MouseEvent<HTMLButtonElement>) => {
    // 1. Calculate click coordinate offset for the ripple effect
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = {
      id: Date.now(),
      x,
      y,
    };
    
    setRipples((prev) => [...prev, newRipple]);

    // Cleanup ripple after animation finishes (600ms)
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    // 2. Select a new random compliment (ensures it is different from the current one if possible)
    let selected = (current: string) => {
      const filtered = compliments.filter(c => c !== current);
      const randomIdx = Math.floor(Math.random() * filtered.length);
      return filtered[randomIdx];
    };
    
    setCompliment(selected(compliment));
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-12 px-6 z-20">
      
      {/* Sleek Glowing Glass Button with Ripple Container */}
      <button
        onClick={handlePress}
        className="relative overflow-hidden px-8 py-4 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] font-mono text-sm tracking-[0.25em] uppercase font-medium transition-all duration-300 select-none active:scale-[0.98] outline-none group cursor-pointer"
      >
        {/* Glowing aura border overlay */}
        <span className="absolute -inset-1 rounded-xl bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 opacity-0 group-hover:opacity-100 blur-[2px] transition-opacity duration-300" />
        
        {/* Text */}
        <span className="relative z-10">Press for a smile & press again for more!😉</span>

        {/* Dynamic click ripples */}
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="absolute rounded-full bg-white/25 pointer-events-none animate-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: "12px",
              height: "12px",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </button>

      {/* Compliment Reveal Block */}
      <div className="h-28 mt-8 flex items-center justify-center w-full max-w-md">
        <AnimatePresence mode="wait">
          {compliment && (
            <motion.p
              key={compliment}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-zinc-300 font-mono text-xs md:text-sm tracking-widest text-center leading-relaxed drop-shadow-[0_0_8px_rgba(255,255,255,0.2)] px-4"
            >
              {compliment}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
