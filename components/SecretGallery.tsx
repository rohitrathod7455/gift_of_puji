"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X } from "lucide-react";

interface MemoryCard {
  id: number;
  gradient: string;
  caption: string;
  number: string;
  imagePath: string;
}

export default function SecretGallery() {
  const [isOpen, setIsOpen] = useState(false);

  const cards: MemoryCard[] = [
    { id: 1, gradient: "from-pink-500/20 via-rose-500/20 to-orange-500/10", caption: "Meri pyaari Badi Behna ki classic pose 📸", number: "01", imagePath: "/photos/secret_1.jpg" },
    { id: 2, gradient: "from-purple-500/20 via-indigo-500/20 to-blue-500/10", caption: "Didi ghar pe relax mode mein... don't disturb 😂", number: "02", imagePath: "/photos/secret_2.jpg" },
    { id: 3, gradient: "from-blue-500/20 via-cyan-500/20 to-teal-500/10", caption: "Professional aur sorted waali Badi Behna 💼", number: "03", imagePath: "/photos/secret_3.jpg" },
    { id: 4, gradient: "from-teal-500/20 via-emerald-500/20 to-green-500/10", caption: "Traditional look mein Didi bilkul pari lagti hai ✨", number: "04", imagePath: "/photos/secret_4.jpeg" },
    { id: 5, gradient: "from-green-500/20 via-lime-500/20 to-yellow-500/10", caption: "Cute aur classy combo - sirf Didi kar sakti hai 😍", number: "05", imagePath: "/photos/secret_5.jpeg" },
    { id: 6, gradient: "from-yellow-500/20 via-amber-500/20 to-orange-500/10", caption: "Didi ka favourite moment - capture karna mushkil tha 🌟", number: "06", imagePath: "/photos/secret_6.jpg" },
    { id: 7, gradient: "from-orange-500/20 via-red-500/20 to-pink-500/10", caption: "Fairy jaisi meri Badi Behna 🧚‍♀️", number: "07", imagePath: "/photos/secret_7.jpg" },
    { id: 8, gradient: "from-red-500/20 via-pink-500/20 to-fuchsia-500/10", caption: "Yeh wali memory? Seedha skip kar dete hain 😅", number: "08", imagePath: "/photos/secret_8.jpg" },
    { id: 9, gradient: "from-fuchsia-500/20 via-purple-500/20 to-violet-500/10", caption: "Chill mode Didi - unbothered and glowing 🌸", number: "09", imagePath: "/photos/secret_9.jpg" },
    { id: 10, gradient: "from-zinc-500/20 via-slate-500/20 to-zinc-600/10", caption: "Meri sabse favourite insaan - my Badi Behna 💛", number: "10", imagePath: "/photos/secret_10.jpg" },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center py-20 px-6 z-20 w-full min-h-[60vh] select-none font-sans">
      
      {/* Scrollbar-hiding stylesheet injection */}
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE/Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}} />

      {/* 1. Visual Trigger Button */}
      <div 
        onClick={() => setIsOpen(true)}
        className="flex flex-col items-center cursor-pointer group active:scale-95 transition-transform duration-300"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 rounded-full border border-white/10 bg-white/5 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(139,92,246,0.3)] hover:border-violet-500/30 hover:bg-white/10 transition-all duration-300"
        >
          <Camera className="w-6 h-6 text-zinc-300 group-hover:text-white transition-colors duration-300" />
        </motion.div>
        
        {/* Glowing trigger text */}
        <p className="mt-6 text-zinc-400 text-xs md:text-sm tracking-[0.2em] text-center font-light leading-relaxed group-hover:text-zinc-200 transition-colors duration-300 max-w-xs drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
          Click here to see Didi through my eyes... 💛
        </p>
      </div>

      {/* 2. Full-Screen Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 glass-panel backdrop-blur-2xl flex flex-col justify-center p-6 md:p-12 overflow-hidden"
          >
            {/* Sticky Close Button (Top Right) */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-white/15 active:scale-95 border border-white/10 text-white z-50 transition-all duration-300"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title Header */}
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-xs md:text-sm font-mono tracking-[0.35em] text-zinc-400 uppercase font-semibold">
                Meri Badi Behna, Mere Nazariye Se
              </h2>
              <p className="text-[10px] md:text-xs text-zinc-500 tracking-[0.2em] uppercase font-light mt-2">
                Swipe or scroll horizontally to explore
              </p>
            </div>

            {/* Horizontal Scroll Deck */}
            <div className="w-full overflow-hidden relative">
              <div className="overflow-x-auto flex gap-6 md:gap-8 py-8 px-4 scroll-smooth no-scrollbar w-full">
                {cards.map((card, idx) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, x: 60, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.1 }}
                    whileHover={{
                      scale: 1.03,
                      y: -8,
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
                    }}
                    className={`w-72 md:w-80 h-[380px] md:h-[420px] rounded-2xl flex-shrink-0 bg-gradient-to-tr ${card.gradient} border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between p-6 relative overflow-hidden group cursor-pointer transition-shadow duration-300`}
                  >
                    {/* Background Memory Image (falls back to gradient if missing) */}
                    <img
                      src={card.imagePath}
                      alt={card.caption}
                      className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700 pointer-events-none z-0"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {/* Glowing highlight lens flare inside card */}
                    <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-white/5 blur-3xl pointer-events-none group-hover:bg-white/10 transition-colors duration-500 z-10" />
                    
                    {/* Big Card Number */}
                    <span className="text-5xl md:text-6xl font-extralight font-mono tracking-tighter text-white/20 group-hover:text-white/40 transition-colors duration-500 self-start z-10">
                      {card.number}
                    </span>

                    {/* Capsule Caption text overlay */}
                    <p className="text-zinc-100 text-base md:text-lg font-light tracking-wide leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] z-10">
                      {card.caption}
                    </p>
                  </motion.div>
                ))}

                {/* Extra spacer at the end to allow comfortable horizontal scroll overflow */}
                <div className="w-8 md:w-16 flex-shrink-0" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
