"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
// @ts-ignore
import Lenis from "@studio-freight/lenis";
import CakeScene from "@/components/CakeScene";
import StoryScene from "@/components/StoryScene";
import Gallery from "@/components/Gallery";
import MemoryJar from "@/components/MemoryJar";
import ComplimentMachine from "@/components/ComplimentMachine";
import MiniGame from "@/components/MiniGame";
import GrandFinale from "@/components/GrandFinale";
import SecretGallery from "@/components/SecretGallery";

export default function MagicalWorld() {
  const [fireflies, setFireflies] = useState<{ id: number; top: string; left: string; size: number; delay: number; duration: number }[]>([]);
  const [lanterns, setLanterns] = useState<{ id: number; left: string; scale: number; speed: number; delay: number }[]>([]);
  const [localStars, setLocalStars] = useState<{ id: number; top: string; left: string; size: number; twinkle: boolean; delay: string; duration: string }[]>([]);

  // Setup Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Generate Atmospheric Effects
  useEffect(() => {
    // 25 fireflies
    const genFireflies = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 85 + 10}%`,
      left: `${Math.random() * 90 + 5}%`,
      size: Math.random() * 3 + 2, // 2px to 5px
      delay: Math.random() * 5,
      duration: Math.random() * 8 + 6,
    }));
    setFireflies(genFireflies);

    // 12 floating paper lanterns
    const genLanterns = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 85 + 5}%`,
      scale: Math.random() * 0.4 + 0.6, // 0.6 to 1.0
      speed: Math.random() * 18 + 14, // 14s to 32s
      delay: Math.random() * 12,
    }));
    setLanterns(genLanterns);

    // 35 extra parallax background stars
    const genStars = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 70}%`, // only top sky area
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 0.5,
      twinkle: Math.random() > 0.4,
      delay: `${Math.random() * 4}s`,
      duration: `${Math.random() * 3 + 2}s`,
    }));
    setLocalStars(genStars);
  }, []);

  // Parallax Transform Hooks using Framer Motion
  const { scrollY } = useScroll();
  const yMoon = useTransform(scrollY, [0, 1500], [0, 220]);
  const yClouds = useTransform(scrollY, [0, 1500], [0, 480]);
  const yStars = useTransform(scrollY, [0, 1500], [0, 100]);
  const yText = useTransform(scrollY, [0, 300], [0, -80]);
  const opacityText = useTransform(scrollY, [0, 250], [1, 0]);

  return (
    <div className="relative min-h-[800vh] bg-gradient-to-b from-[#020205] via-[#050518] to-[#0c0524] select-none text-white overflow-hidden">
      
      {/* Blinding transition wash fade-out (wipes the white light of Scene 3) */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 bg-white z-50 pointer-events-none"
      />

      {/* Parallax Local Sky Stars (Deep Layer) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {localStars.map((star) => {
          const starStyle = star.twinkle
            ? {
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                y: yStars,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }
            : {
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                y: yStars,
              };

          return (
            <motion.div
              key={star.id}
              style={starStyle}
              className={`absolute rounded-full bg-white opacity-0 ${star.twinkle ? "animate-twinkle" : "opacity-60"}`}
            />
          );
        })}
      </div>

      {/* Glowing Mystical Moon (Parallax Layer) */}
      <motion.div
        style={{ y: yMoon }}
        className="absolute top-28 right-8 md:right-28 w-24 h-24 md:w-32 md:h-32 rounded-full bg-radial from-amber-50 via-amber-100 to-amber-200/80 shadow-[0_0_80px_rgba(251,191,36,0.3)] z-0"
      >
        {/* Soft lunar surface shadows */}
        <div className="absolute top-4 left-6 w-8 h-8 rounded-full bg-zinc-300/10 blur-[1px]" />
        <div className="absolute bottom-6 left-12 w-6 h-6 rounded-full bg-zinc-300/10 blur-[1px]" />
      </motion.div>

      {/* Horizontal Drifting Parallax Clouds */}
      <div className="absolute inset-x-0 top-0 h-full pointer-events-none z-0 overflow-hidden">
        <motion.div
          style={{ y: yClouds }}
          initial={{ left: "-450px" }}
          animate={{ x: ["0vw", "135vw"] }}
          transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
          className="absolute top-36 w-[450px] h-36 bg-indigo-950/20 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          style={{ y: yClouds }}
          initial={{ right: "-400px" }}
          animate={{ x: ["0vw", "-135vw"] }}
          transition={{ duration: 160, repeat: Infinity, ease: "linear" }}
          className="absolute top-72 w-[400px] h-28 bg-violet-950/15 rounded-full blur-3xl pointer-events-none"
        />
      </div>

      {/* Ambient floating fireflies */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {fireflies.map((f) => (
          <motion.div
            key={f.id}
            className="absolute rounded-full bg-yellow-200/80 shadow-[0_0_6px_rgba(253,224,71,0.8)]"
            style={{
              left: f.left,
              top: f.top,
              width: f.size,
              height: f.size,
            }}
            animate={{
              x: [0, Math.random() * 80 - 40, Math.random() * 80 - 40, 0],
              y: [0, Math.random() * 80 - 40, Math.random() * 80 - 40, 0],
              opacity: [0.3, 0.9, 0.4, 0.9, 0.3],
              scale: [1, 1.2, 0.8, 1.2, 1],
            }}
            transition={{
              duration: f.duration,
              repeat: Infinity,
              delay: f.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating Paper Lanterns */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {lanterns.map((l) => (
          <motion.div
            key={l.id}
            className="absolute w-6 h-9 md:w-8 md:h-12 bg-gradient-to-b from-amber-400 via-orange-500 to-red-600 rounded-t-md rounded-b shadow-[0_0_15px_rgba(249,115,22,0.55)] flex items-center justify-center"
            style={{
              left: l.left,
              scale: l.scale,
              transformOrigin: "bottom center",
            }}
            animate={{
              y: ["100vh", "-130vh"],
              x: [0, Math.random() * 60 - 30, Math.random() * 60 - 30, 0],
              rotate: [0, 4, -4, 0],
            }}
            transition={{
              y: { duration: l.speed, repeat: Infinity, delay: l.delay, ease: "linear" },
              x: { duration: l.speed / 2, repeat: Infinity, delay: l.delay, ease: "easeInOut" },
              rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            {/* Inner flame flicker */}
            <div className="w-2.5 h-4 bg-yellow-100 rounded-full blur-[1px] animate-pulse" />
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator overlay */}
      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="absolute top-12 left-0 right-0 flex flex-col items-center justify-center text-center z-20 pointer-events-none select-none"
      >
        <span className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-zinc-400 font-light font-mono">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-1.5 h-2.5 border-r border-b border-zinc-400 rotate-45 mt-3 opacity-60"
        />
      </motion.div>

      {/* Fold 1: Sky Intro Spacer (allows scrolling 100vh to explore) */}
      <div className="h-[100vh] w-full pointer-events-none" />

      {/* Fold 2: Birthday Celebration Cake Scene */}
      <div className="relative min-h-[100vh] w-full flex items-center justify-center z-20 pb-24">
        <CakeScene />
      </div>

      {/* Fold 3: Storytelling & Polaroid Gallery */}
      <div className="relative min-h-[120vh] w-full flex flex-col items-center justify-center z-20">
        <StoryScene />
        <Gallery />
      </div>

      {/* Fold 4: Interactive Memories */}
      <div className="relative min-h-[100vh] w-full flex flex-col items-center justify-start z-20 pb-20 pt-20">
        <MemoryJar />
        <ComplimentMachine />
      </div>

      {/* Fold 5: Fun Interactions (Balloon Game) */}
      <div className="relative min-h-[100vh] w-full flex flex-col items-center justify-start z-20 pb-20">
        <MiniGame />
      </div>

      {/* Fold 6: The Secret Gallery */}
      <div className="relative min-h-[100vh] w-full flex flex-col items-center justify-start z-20 pb-20">
        <SecretGallery />
      </div>

      {/* Fold 7: The Grand Finale */}
      <div className="relative min-h-[120vh] w-full flex flex-col items-center justify-start z-20 pb-48 pt-10">
        <GrandFinale />
      </div>

      {/* Landscape Ground Elements at the bottom of the scroll */}
      <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-black via-zinc-950 to-transparent z-10 flex flex-col items-center justify-center p-6 text-center">
        {/* Soft magical lights sitting on ground */}
        <div className="absolute w-[600px] h-32 bg-violet-950/20 rounded-full blur-3xl pointer-events-none" />
      </div>

    </div>
  );
}
