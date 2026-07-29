"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { fadeOutAmbient } from "@/lib/audio";

interface StarNode {
  x: number;
  y: number;
}

export default function GrandFinale() {
  const [showBirthday, setShowBirthday] = useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [typedMessage, setTypedMessage] = useState("");
  
  const finalLetter = "If you ever revisit this page someday, I hope you're doing great and iss Rohit ke liye Khush rehna hai tumko humesha 😉... kidding khudke liye khush rho because you deserves mam...";

  // 1. Constellation observer
  const { ref: constellationRef, inView: constellationInView } = useInView({
    triggerOnce: true,
    threshold: 0.35,
  });

  // 2. Credits observer to trigger native Howler fade
  const { ref: creditsRef, inView: creditsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // Trigger global volume fade-out when credits are scrolled into view
  useEffect(() => {
    if (creditsInView) {
      // Fade out audio natively over 4 seconds (4000ms)
      fadeOutAmbient(4000);
    }
  }, [creditsInView]);

  // Spell name transition timer
  useEffect(() => {
    if (constellationInView) {
      const timer = setTimeout(() => {
        setShowBirthday(true);
      }, 6500); // 4.5s drawing transition + 2s dramatic pause
      return () => clearTimeout(timer);
    }
  }, [constellationInView]);

  // Typewriter effect for the time capsule message
  useEffect(() => {
    if (isGiftOpen) {
      let index = 0;
      const interval = setInterval(() => {
        setTypedMessage(finalLetter.slice(0, index + 1));
        index++;
        if (index >= finalLetter.length) {
          clearInterval(interval);
        }
      }, 60);
      return () => clearInterval(interval);
    }
  }, [isGiftOpen]);

  // Letter paths coordinates spelling "DISHU"
  const constellationPaths = [
    // D
    "M 40 20 L 40 100",
    "M 40 20 C 100 20, 100 100, 40 100",
    // I
    "M 120 20 L 160 20",
    "M 140 20 L 140 100",
    "M 120 100 L 160 100",
    // S
    "M 240 30 C 240 15, 190 10, 190 40 C 190 70, 240 60, 240 90 C 240 115, 190 110, 190 90",
    // H
    "M 280 20 L 280 100",
    "M 340 20 L 340 100",
    "M 280 60 L 340 60",
    // U
    "M 380 20 L 380 80 C 380 105, 440 105, 440 80 L 440 20"
  ];

  // Star node positions on the path junctions
  const starNodes: StarNode[] = [
    // D
    { x: 40, y: 20 }, { x: 40, y: 60 }, { x: 40, y: 100 }, { x: 81, y: 60 },
    // I
    { x: 120, y: 20 }, { x: 140, y: 20 }, { x: 160, y: 20 }, { x: 140, y: 60 }, { x: 120, y: 100 }, { x: 140, y: 100 }, { x: 160, y: 100 },
    // S
    { x: 240, y: 30 }, { x: 190, y: 40 }, { x: 215, y: 65 }, { x: 240, y: 90 }, { x: 190, y: 90 },
    // H
    { x: 280, y: 20 }, { x: 280, y: 60 }, { x: 280, y: 100 }, { x: 340, y: 20 }, { x: 340, y: 60 }, { x: 340, y: 100 },
    // U
    { x: 380, y: 20 }, { x: 380, y: 80 }, { x: 410, y: 94 }, { x: 440, y: 80 }, { x: 440, y: 20 }
  ];

  return (
    <div className="relative flex flex-col items-center w-full max-w-5xl mx-auto px-6 select-none font-sans z-20 pb-32">
      
      {/* Import Caveat font locally */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');
        .font-handwritten {
          font-family: 'Caveat', cursive;
        }
      `}} />

      {/* ---------------- Scene 14: Constellation Section ---------------- */}
      <div 
        ref={constellationRef}
        className="w-full min-h-[60vh] flex flex-col items-center justify-center relative mb-32"
      >
        <AnimatePresence mode="wait">
          {!showBirthday ? (
            <motion.div
              key="constellation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="flex flex-col items-center"
            >
              {/* Info Subtitle */}
              <p className="text-zinc-500 text-xs md:text-sm tracking-[0.3em] uppercase font-light mb-8 text-center animate-pulse">
                Looking up at the night sky...
              </p>

              {/* Constellation SVG Canvas */}
              <svg 
                viewBox="0 0 480 120" 
                className="w-full max-w-2xl h-auto drop-shadow-[0_0_20px_rgba(251,191,36,0.35)]"
              >
                {/* Drawn Connecting Lines */}
                {constellationPaths.map((path, idx) => (
                  <motion.path
                    key={idx}
                    d={path}
                    initial={{ pathLength: 0 }}
                    animate={constellationInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                    stroke="rgba(251, 191, 36, 0.65)"
                    strokeWidth="1.5"
                    strokeDasharray="6,4" // dotted constellation aesthetic
                    fill="none"
                  />
                ))}

                {/* Glowing Nodes (Stars) */}
                {starNodes.map((star, idx) => (
                  <motion.circle
                    key={idx}
                    cx={star.x}
                    cy={star.y}
                    r="3"
                    fill="#fff"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={constellationInView ? { opacity: [0, 1, 0.7, 1], scale: [0, 1.3, 0.9, 1] } : {}}
                    transition={{
                      opacity: { duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: (idx % 4) * 0.3 },
                      scale: { duration: 1.0, delay: (idx % 3) * 0.2 }
                    }}
                    className="shadow-2xl"
                    style={{ filter: "drop-shadow(0 0 6px rgba(255,255,255,1))" }}
                  />
                ))}
              </svg>
            </motion.div>
          ) : (
            <motion.div
              key="birthdayText"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="text-center flex flex-col items-center"
            >
              <h1 className="text-3xl md:text-5xl font-extralight tracking-[0.35em] text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-pink-400 to-violet-400 drop-shadow-[0_0_20px_rgba(244,114,182,0.4)] uppercase">
                HAPPY BIRTHDAY DISHU
              </h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1.0 }}
                className="mt-6 w-32 h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ---------------- Scene 16: Time Capsule Section ---------------- */}
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center relative mb-44">
        
        {/* Glow backdrop light */}
        <div className="absolute w-80 h-80 bg-violet-950/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col items-center z-10">
          <p className="text-zinc-500 text-xs tracking-[0.25em] uppercase font-light mb-10 text-center">
            {isGiftOpen ? "A capsule of warmth" : "Tap the gift to open"}
          </p>

          {/* Interactive Gift Box */}
          <div 
            onClick={() => setIsGiftOpen(true)}
            className={`relative w-36 h-36 flex items-center justify-center ${!isGiftOpen ? "cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-300" : ""}`}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(251,191,36,0.25)]">
              {/* Gift Box Base */}
              <rect x="25" y="45" width="50" height="40" rx="3" fill="#ec4899" />
              <rect x="46" y="45" width="8" height="40" fill="#fbbf24" /> {/* Ribbon vertical */}

              {/* Gift Box Lid */}
              <motion.g
                animate={isGiftOpen ? { y: -30, x: 20, rotate: 25, opacity: 0 } : { y: 0, x: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 80, damping: 10 }}
                style={{ transformOrigin: "right bottom" }}
              >
                <rect x="21" y="33" width="58" height="12" rx="2" fill="#f472b6" />
                <rect x="46" y="33" width="8" height="12" fill="#fbbf24" /> {/* Ribbon vertical top */}
                {/* Ribbon Bow */}
                <path d="M50 33 C40 20, 48 20, 50 33 C52 20, 60 20, 50 33" fill="#fbbf24" />
              </motion.g>
            </svg>
          </div>

          {/* Opened Capsule Content Message */}
          <div className="h-24 mt-12 flex items-center justify-center w-full max-w-md">
            <AnimatePresence>
              {isGiftOpen && (
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.0, ease: "easeOut" }}
                  className="font-handwritten text-2xl md:text-3xl text-amber-200/90 text-center leading-relaxed px-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                >
                  "{typedMessage}"
                  {typedMessage.length < finalLetter.length && (
                    <span className="inline-block w-1.5 h-5 ml-1 bg-amber-200 animate-pulse" />
                  )}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ---------------- Scene 17: Credits & Audio Fade ---------------- */}
      <div 
        ref={creditsRef}
        className="w-full border-t border-zinc-900 pt-20 flex flex-col items-center justify-center text-center relative"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={creditsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className="max-w-xl flex flex-col items-center"
        >
          {/* Star symbol icon */}
          <div className="text-zinc-600 mb-8 select-none text-lg">✦ ✦ ✦</div>

          {/* Credits Paragraph */}
          <p className="text-zinc-500 font-mono text-xs md:text-sm tracking-[0.2em] leading-loose uppercase max-w-md md:max-w-lg">
            Made with lots of debugging, late nights, thousands of lines of code, and one genuine wish to make you smile.. so hasi nahi bhi aayi and khushi nahi bhi hui still smile kr dena... atleast i deserve to see you smile aaj(actually i deserve to see you smile everyday but still 😅) because you are the Best...💛
          </p>

          <span className="mt-16 text-[9px] font-mono tracking-[0.3em] text-zinc-700 uppercase">
            © 3 AUGUST | Crafted with ❤️ by Rohit
          </span>
        </motion.div>
      </div>

    </div>
  );
}
