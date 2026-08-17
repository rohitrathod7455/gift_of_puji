"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function StoryScene() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.35,
  });

  const lines = [
    "Growing up...",
    "I had a superhero by my side...",
    "who showed me the way when I was lost...",
    "And Didi, that superhero has always been you 💛"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 1.4, // 1.4s delay between each line reveal
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        ease: "easeOut",
      },
    },
  } as const;

  return (
    <div 
      ref={ref}
      className="relative flex flex-col items-center justify-center py-24 px-6 text-center select-none font-mono z-20"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="flex flex-col gap-8 md:gap-12 max-w-2xl"
      >
        {lines.map((line, index) => (
          <motion.p
            key={index}
            variants={itemVariants}
            className={`text-lg md:text-xl font-light tracking-[0.3em] text-zinc-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] leading-relaxed ${
              index === 2 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-amber-200 to-zinc-200 font-normal drop-shadow-[0_0_12px_rgba(251,191,36,0.2)]" 
                : ""
            }`}
          >
            {line}
          </motion.p>
        ))}
      </motion.div>
    </div>
  );
}
