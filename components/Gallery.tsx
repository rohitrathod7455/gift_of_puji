"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface PolaroidCard {
  id: number;
  src: string;
  caption: string;
  defaultTilt: number;
}

export default function Gallery() {
  const cards: PolaroidCard[] = [
    {
      id: 1,
      src: "/photos/dishu1.jpg",
      caption: "When you were truly Happy, cute little divine dishu...💛",
      defaultTilt: -2,
    },
    {
      id: 2,
      src: "/photos/dishu2.jpg",
      caption: "My fav pic of yours... pure cuteness and innocence...💛",
      defaultTilt: 1.5,
    },
    {
      id: 3,
      src: "/photos/dishu3.jpg",
      caption: "A wish waiting to happen, to see you in this dress with this bindi",
      defaultTilt: -1,
    },
    {
      id: 4,
      src: "/photos/dishu4.jpeg",
      caption: "Chasing the floating lights....✨",
      defaultTilt: 2.5,
    },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center py-16 px-6 z-20 w-full max-w-6xl mx-auto">
      
      {/* Import Caveat font for handwritten captions */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');
        .font-handwritten {
          font-family: 'Caveat', cursive;
        }
      `}} />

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
              z: 20, // 3D element lift
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
            }}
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
                sizes="(max-w-700px) 100vw, 300px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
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
    </div>
  );
}
