"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { playAmbient } from "@/lib/audio";

interface DoorScreenProps {
  onEnter: () => void;
}

export default function DoorScreen({ onEnter }: DoorScreenProps) {
  const [particles, setParticles] = useState<{ id: number; x: string; y: string; size: number; delay: number; duration: number }[]>([]);
  const [isOpening, setIsOpening] = useState(false);

  // Generate floating dust particles on mount
  useEffect(() => {
    const generated = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 80 + 10}%`,
      size: Math.random() * 3 + 1, // 1px to 4px
      delay: Math.random() * 4,
      duration: Math.random() * 12 + 8, // 8s to 20s
    }));
    setParticles(generated);
  }, []);

  const handleOpenDoor = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Play the ambient music via singleton
    playAmbient();

    // After 3 seconds (cinematic opening delay), call onEnter
    setTimeout(() => {
      onEnter();
    }, 3000);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-black overflow-hidden select-none font-sans">
      
      {/* Floating Dust Particles Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-amber-200/20 shadow-[0_0_4px_rgba(251,191,36,0.3)] pointer-events-none"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: ["0px", "-250px"],
              x: ["0px", `${(Math.random() - 0.5) * 80}px`],
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Ambient background glows for door frame setup */}
      <div className="absolute w-[500px] h-[500px] bg-violet-950/15 rounded-full blur-3xl pointer-events-none z-0" />
      
      {/* Main Mystical Door Container */}
      <div className="relative flex flex-col items-center z-10">
        <p className="text-zinc-500 text-xs md:text-sm tracking-[0.35em] uppercase font-extralight mb-12 animate-pulse text-center">
          {isOpening ? "The seal is broken" : "Tap the door to enter"}
        </p>

        {/* 3D Door frame viewport wrapper */}
        <div
          onClick={handleOpenDoor}
          className="relative w-64 h-96 flex border-[4px] border-amber-500/20 rounded-t-full bg-zinc-950 shadow-[0_0_60px_rgba(139,92,246,0.1),_inset_0_0_30px_rgba(0,0,0,0.9)] overflow-hidden cursor-pointer group"
          style={{ perspective: "1000px" }}
        >
          {/* Internal arch light leaks before opening */}
          <div className="absolute inset-0 rounded-t-full border border-amber-500/5 pointer-events-none z-20 group-hover:border-amber-500/10 transition-colors duration-500" />
          
          {/* Portal Blinding Light Spill Behind Leaves */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={
              isOpening
                ? {
                    opacity: 1,
                    scale: 3,
                    boxShadow: "0 0 100px 50px rgba(251, 191, 36, 0.8)",
                  }
                : {}
            }
            transition={{ duration: 2.2, ease: "easeIn" }}
            className="absolute inset-0 m-auto w-32 h-32 rounded-full bg-radial from-amber-100 via-amber-400/80 to-transparent pointer-events-none mix-blend-screen z-0 opacity-0"
          />

          {/* Left Door Leaf */}
          <motion.div
            style={{ transformOrigin: "left center" }}
            animate={isOpening ? { rotateY: -105, opacity: 0.7 } : { rotateY: 0 }}
            transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
            className="w-1/2 h-full bg-zinc-900 border-r border-amber-500/15 relative overflow-hidden flex flex-col justify-between items-end py-12 px-3 shadow-[inset_-10px_0_20px_rgba(0,0,0,0.8)]"
          >
            {/* Wooden/Metal detailed panels */}
            <div className="w-full h-1/3 border border-amber-500/10 rounded-tl-full opacity-60" />
            <div className="w-full h-1/3 border border-amber-500/10 rounded-md opacity-60 my-4" />
            
            {/* Left Door handle ring */}
            <div className="w-4 h-8 border border-zinc-700 bg-zinc-800 rounded-l-full absolute right-0 top-1/2 -translate-y-1/2 border-r-0 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-amber-500/30 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
            </div>
          </motion.div>

          {/* Right Door Leaf */}
          <motion.div
            style={{ transformOrigin: "right center" }}
            animate={isOpening ? { rotateY: 105, opacity: 0.7 } : { rotateY: 0 }}
            transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
            className="w-1/2 h-full bg-zinc-900 border-l border-amber-500/15 relative overflow-hidden flex flex-col justify-between items-start py-12 px-3 shadow-[inset_10px_0_20px_rgba(0,0,0,0.8)]"
          >
            {/* Wooden/Metal detailed panels */}
            <div className="w-full h-1/3 border border-amber-500/10 rounded-tr-full opacity-60" />
            <div className="w-full h-1/3 border border-amber-500/10 rounded-md opacity-60 my-4" />

            {/* Right Door handle ring */}
            <div className="w-4 h-8 border border-zinc-700 bg-zinc-800 rounded-r-full absolute left-0 top-1/2 -translate-y-1/2 border-l-0 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-amber-500/30 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
            </div>
          </motion.div>

          {/* Glowing Center Seam Light Leak */}
          <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-amber-400/25 blur-[1px] pointer-events-none transition-opacity duration-500 ${isOpening ? "opacity-0" : "opacity-100"}`} />
        </div>
      </div>

      {/* Majestic fullscreen wash-out blinding light flash */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isOpening ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.4, duration: 1.5, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-white z-50 pointer-events-none mix-blend-overlay opacity-0"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={isOpening ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.8, duration: 1.2, ease: "easeInOut" }}
        className="absolute inset-0 bg-white z-50 pointer-events-none opacity-0"
      />
    </div>
  );
}
