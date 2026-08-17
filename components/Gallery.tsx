"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

interface PolaroidCard {
  id: number;
  src: string;
  caption: string;
  defaultTilt: number;
  objectPosition?: string;
}

export default function Gallery() {
  const [selectedCard, setSelectedCard] = useState<PolaroidCard | null>(null);

  const cards: PolaroidCard[] = [
    {
      id: 1,
      src: "/photos/p1.jpeg",
      caption: "Thats our best family photo just because of you...",
      defaultTilt: -2,
      objectPosition: "center",
    },
    {
      id: 2,
      src: "/photos/p2.jpeg",
      caption: "uss... 😂",
      defaultTilt: 1.5,
      objectPosition: "center",
    },
    {
      id: 3,
      src: "/photos/p3.jpeg",
      caption: "you and your obsession with my tshirts ...although happy birthday 🥳",
      defaultTilt: -1,
      objectPosition: "top center",
    },
    {
      id: 4,
      src: "/photos/p4.jpeg",
      caption: "aamhi Monjulikaaa😂",
      defaultTilt: 2.5,
      objectPosition: "center",
    },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center py-16 px-6 z-20 w-full max-w-6xl mx-auto select-none">
      
      {/* Import Caveat font for handwritten captions */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');
        .font-handwritten {
          font-family: 'Caveat', cursive;
        }
      `}} />

      <p className="text-zinc-500 text-xs md:text-sm tracking-[0.25em] uppercase font-light mb-8 text-center animate-pulse">
        Click any photo to view in full size 📸
      </p>

      {/* Grid container with beautiful polaroids */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 w-full justify-items-center">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: card.id * 0.15 }}
            style={{ rotate: card.defaultTilt }}
            whileHover={{
              scale: 1.06,
              rotate: 0,
              y: -15,
              z: 20,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
            }}
            onClick={() => setSelectedCard(card)}
            className="w-64 bg-zinc-50 p-4 pb-6 shadow-[0_10px_20px_rgba(0,0,0,0.4)] rounded border border-white/80 text-zinc-800 transition-shadow duration-300 flex flex-col items-center group cursor-pointer"
          >
            {/* Polaroid Image Wrapper */}
            <div className="relative w-full aspect-square bg-zinc-800 overflow-hidden rounded-sm border border-zinc-200/50 shadow-inner">
              {/* Soft overlay on top of images for polaroid vintage look */}
              <div className="absolute inset-0 bg-amber-500/5 mix-blend-color-burn z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10 pointer-events-none" />
              
              <Image
                src={card.src}
                alt={card.caption}
                fill
                sizes="(max-width: 700px) 100vw, 300px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                style={{ objectPosition: card.objectPosition || "center" }}
                priority={card.id <= 2}
              />
            </div>

            {/* Polaroid handwritten caption */}
            <div className="mt-5 w-full text-center px-1">
              <span className="font-handwritten text-2xl md:text-3xl text-zinc-700 font-semibold tracking-wide drop-shadow-[0_0.5px_0.5px_rgba(0,0,0,0.05)]">
                {card.caption}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full-Screen Lightbox Modal for Full Size View */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 cursor-pointer"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCard(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Polaroid Lightbox Card */}
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[85vh] bg-zinc-50 p-6 md:p-8 rounded-lg shadow-2xl flex flex-col items-center cursor-default overflow-y-auto"
            >
              <div className="relative w-full max-h-[60vh] min-h-[300px] bg-zinc-900 rounded overflow-hidden flex items-center justify-center">
                <img
                  src={selectedCard.src}
                  alt={selectedCard.caption}
                  className="w-full h-full object-contain max-h-[60vh] rounded"
                />
              </div>

              <div className="mt-6 text-center">
                <p className="font-handwritten text-3xl md:text-4xl text-zinc-800 font-semibold">
                  {selectedCard.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
