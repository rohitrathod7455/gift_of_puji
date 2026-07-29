"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MemoryJar() {
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [currentMemory, setCurrentMemory] = useState("");
  const [particles, setParticles] = useState<{ id: number; left: string; top: string; size: number; delay: number; duration: number }[]>([]);

  const memories = [
    "That time we stayed up until 4 AM talking about everything and nothing....",
    "The spontaneous road trip Poonawaala ka kabristan where you were scared but I loved when you were close to me.",
    "When we first met outside the gym and talked for hours and then I realized I had to leave but I didn't want to.",
    "When you used to say 'Mujhe borr horaaa' and I used to reply 'Mujhee bhi borrr horaaaaa' and then when you used to reply with 'aur hota kya hai tujhee'...",
    "Woh roj milne ki streak bnana like miss krna is impossible",
    "The way you used to tell ki har raat ko khane ke baad bhi tumhe bhuk lgti thi and you said ki'bhuk lg rh hai yaar'",
    "umm woh gaadi pr se girne waala toh yaad na krna hi better hai ig...",
    "Remember when coincidently we were listening to the same song 'Teri jhuki nazar' and we were like 'Iske picche koi toh reason hogaa' and i was very happy ... ",
    "When you wished me din mei bohoot baar happy birthday trying to make me feel special and I was like 'Thankyouuuu' but deep down I loved it."
  ];

  // Generate memory core particles on mount
  useEffect(() => {
    const generated = Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      left: `${20 + Math.random() * 60}%`,
      top: `${35 + Math.random() * 50}%`,
      size: Math.random() * 4 + 4, // 4px to 8px
      delay: Math.random() * 2,
      duration: Math.random() * 4 + 3, // 3s to 7s
    }));
    setParticles(generated);
  }, []);

  const handleJarTap = () => {
    const randomIdx = Math.floor(Math.random() * memories.length);
    setCurrentMemory(memories[randomIdx]);
    setIsNoteOpen(true);
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-16 px-4 z-20">
      
      {/* Import Caveat font for handwritten note */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');
        .font-handwritten {
          font-family: 'Caveat', cursive;
        }
      `}} />

      {/* Description title */}
      <p className="text-zinc-500 text-xs md:text-sm tracking-[0.25em] uppercase font-light mb-8 text-center animate-pulse">
        Tap the jar to release a memory (Each time you tap, a new memory will appear 😁)
      </p>

      {/* 3D Glassmorphic Memory Jar Container */}
      <div 
        onClick={handleJarTap}
        className="relative w-44 h-60 flex flex-col items-center cursor-pointer group active:scale-95 transition-transform duration-300"
      >
        {/* Jar Lid (Wooden Top) */}
        <div className="w-20 h-4 bg-amber-800/80 rounded-t border-t border-x border-white/10 shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),0_2px_4px_rgba(0,0,0,0.5)] z-20" />
        <div className="w-16 h-2 bg-amber-900 rounded border-x border-white/5 z-20 shadow-md" />

        {/* Jar Body */}
        <div className="glass-panel w-full flex-1 rounded-b-[40px] rounded-t-[16px] relative overflow-hidden border border-white/15 flex items-center justify-center shadow-[0_15px_30px_rgba(0,0,0,0.6),_inset_0_0_15px_rgba(255,255,255,0.1)] group-hover:border-white/30 group-hover:shadow-[0_20px_40px_rgba(139,92,246,0.15),_inset_0_0_20px_rgba(255,255,255,0.15)] transition-all duration-500">
          
          {/* Jar neck reflection highlights */}
          <div className="absolute top-2 inset-x-4 h-0.5 bg-white/20 rounded-full blur-[0.5px]" />
          <div className="absolute top-0 bottom-0 left-3 w-1.5 bg-gradient-to-r from-white/10 to-transparent blur-[0.5px]" />

          {/* Floating glowing memory cores (Dots) */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-gradient-to-r from-amber-200 to-yellow-400 shadow-[0_0_10px_4px_rgba(253,224,71,0.6)] mix-blend-screen"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -25, 0],
                x: [0, (p.id % 2 === 0 ? 15 : -15), 0],
                scale: [1, 1.25, 1],
                opacity: [0.4, 0.9, 0.4],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Magical bottom base glow */}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-amber-500/10 to-transparent pointer-events-none rounded-b-[40px] blur-sm" />
        </div>

        {/* Shadow cast on table */}
        <div className="w-36 h-2 bg-black/60 rounded-full blur-sm mt-3 opacity-80 group-hover:w-40 group-hover:opacity-60 transition-all duration-500" />
      </div>

      {/* Floating Memory Note Modal */}
      <AnimatePresence>
        {isNoteOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-6">
            {/* Modal click-outside backdrop */}
            <div 
              className="absolute inset-0 cursor-default"
              onClick={() => setIsNoteOpen(false)}
            />

            {/* Note Paper (Floats up from center) */}
            <motion.div
              initial={{ scale: 0.2, y: 180, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, y: 0, rotate: 1, opacity: 1 }}
              exit={{ scale: 0.2, y: 180, rotate: -8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 95, damping: 15 }}
              onClick={(e) => e.stopPropagation()} // stop click propagation
              className="relative w-full max-w-sm bg-[#fcfcf4] text-zinc-800 p-8 rounded-lg shadow-2xl border-t-8 border-amber-400 border-l border-r border-b border-zinc-200/50 flex flex-col items-center justify-center font-handwritten min-h-[180px] z-10"
            >
              {/* Paper texture overlay details */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:100%_28px] pointer-events-none rounded-lg" />
              <div className="absolute top-2.5 left-4 w-4 h-4 rounded-full bg-zinc-400/10 border border-zinc-400/5 pointer-events-none" />
              
              {/* Memory Text */}
              <p className="text-2xl md:text-3xl font-medium tracking-wide text-zinc-700 text-center leading-relaxed font-handwritten mt-2 px-2">
                "{currentMemory}"
              </p>

              {/* Close helper */}
              <button 
                onClick={() => setIsNoteOpen(false)}
                className="mt-8 text-xs font-mono tracking-widest text-zinc-400 uppercase hover:text-zinc-600 transition-colors duration-300 font-light border border-zinc-300/60 rounded-full px-4 py-1.5 hover:bg-zinc-100"
              >
                Close Note
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
