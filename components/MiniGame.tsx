import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface Balloon {
  id: number;
  color: string;
  gradient: string;
  x: string;
  yStart: number;
  swayRange: number;
  duration: number;
  delay: number;
}

interface Spark {
  id: number;
  x: number;
  y: number;
  color: string;
  left: string;
}

export default function MiniGame() {
  const [popped, setPopped] = useState<Record<number, boolean>>({});
  const [sparks, setSparks] = useState<Spark[]>([]);

  const balloons: Balloon[] = [
    { id: 1, color: "#ec4899", gradient: "from-pink-400 to-pink-600", x: "12%", yStart: 250, swayRange: 15, duration: 4.2, delay: 0.2 },
    { id: 2, color: "#a855f7", gradient: "from-purple-400 to-purple-600", x: "30%", yStart: 210, swayRange: 20, duration: 5.0, delay: 0.8 },
    { id: 3, color: "#06b6d4", gradient: "from-cyan-400 to-cyan-600", x: "50%", yStart: 260, swayRange: 18, duration: 4.5, delay: 0.0 },
    { id: 4, color: "#f97316", gradient: "from-orange-400 to-orange-600", x: "70%", yStart: 220, swayRange: 22, duration: 5.5, delay: 1.1 },
    { id: 5, color: "#84cc16", gradient: "from-lime-400 to-lime-600", x: "88%", yStart: 240, swayRange: 16, duration: 4.8, delay: 0.5 },
  ];

  const poppedCount = Object.values(popped).filter(Boolean).length;
  const isUnlocked = poppedCount === 5;

  const handlePop = (balloon: Balloon) => {
    if (popped[balloon.id]) return;

    const newPopped = { ...popped, [balloon.id]: true };
    setPopped(newPopped);

    // 2. Generate burst sparks
    const color = balloon.color;
    const newSparks = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 140, // explode radius
      y: (Math.random() - 0.5) * 140,
      color,
      left: balloon.x,
    }));

    setSparks((prev) => [...prev, ...newSparks]);

    // Clean up sparks after animation completes
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => !newSparks.some((ns) => ns.id === s.id)));
    }, 850);

    // If all popped, launch celebratory confetti!
    if (Object.values(newPopped).filter(Boolean).length === 5) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-20 px-6 z-20 w-full min-h-[500px] overflow-hidden select-none">
      {/* Game Counter Header */}
      <div className="text-center mb-12">
        <h2 className="text-sm md:text-base tracking-[0.25em] font-mono uppercase font-light text-zinc-400">
          {isUnlocked ? "YAY! All balloons popped! 🎉" : "Pop all the balloons! 🎈"}
        </h2>
        <p className="mt-3 text-2xl font-semibold font-mono tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]">
          {isUnlocked ? "Happy Birthday Didi! 🎂✨" : `${poppedCount}/5`}
        </p>
      </div>

      {/* Balloons Playfield container */}
      <div className="relative w-full max-w-4xl h-[360px] border border-white/5 bg-white/2 rounded-2xl overflow-hidden backdrop-blur-[1px] flex items-center justify-center">
        {/* Render Balloons */}
        <AnimatePresence>
          {balloons.map((b) => {
            if (popped[b.id]) return null;

            return (
              <motion.div
                key={b.id}
                initial={{ y: 400, opacity: 0 }}
                animate={{
                  y: [400, b.yStart - 180],
                  opacity: 1,
                }}
                transition={{
                  y: { duration: 1.6, ease: "easeOut", delay: b.delay },
                  opacity: { duration: 1.2, delay: b.delay },
                }}
                className="absolute cursor-pointer flex flex-col items-center group"
                style={{ left: b.x }}
              >
                {/* Secondary swaying loop animation */}
                <motion.div
                  animate={{
                    x: [0, b.swayRange / 2, -b.swayRange / 2, 0],
                    y: [0, -12, 12, 0],
                  }}
                  transition={{
                    duration: b.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  onClick={() => handlePop(b)}
                  className="flex flex-col items-center"
                >
                  {/* Balloon Body SVG */}
                  <svg
                    viewBox="0 0 100 130"
                    className="w-14 h-20 md:w-16 md:h-22 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:scale-105 transition-transform duration-300"
                  >
                    <defs>
                      <radialGradient
                        id={`balloon-grad-${b.id}`}
                        cx="30%"
                        cy="30%"
                        r="70%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#ffffff"
                          stopOpacity="0.4"
                        />
                        <stop
                          offset="25%"
                          stopColor={b.color}
                          stopOpacity="0.8"
                        />
                        <stop offset="100%" stopColor={b.color} />
                      </radialGradient>
                    </defs>
                    {/* Main Egg */}
                    <ellipse
                      cx="50"
                      cy="55"
                      rx="35"
                      ry="45"
                      fill={`url(#balloon-grad-${b.id})`}
                    />
                    {/* Bottom Knot */}
                    <polygon points="50,100 44,108 56,108" fill={b.color} />
                    {/* String */}
                    <path
                      d="M50,108 Q45,120 50,135"
                      stroke="white"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.35"
                    />
                  </svg>

                  {/* Gentle hover shine spark */}
                  <div className="absolute top-4 left-6 w-3 h-1.5 bg-white/40 rounded-full blur-[0.5px] -rotate-12 pointer-events-none" />
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Celebration text when all popped */}
        {isUnlocked && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-center p-6"
          >
            <p className="text-xl md:text-2xl font-mono text-amber-200 tracking-wider">
              ✨ You popped them all! ✨
            </p>
            <p className="text-xs text-zinc-400 tracking-widest mt-2 uppercase font-light">
              Keep scrolling down to see the final surprise!
            </p>
          </motion.div>
        )}

        {/* Pop Particle Sparks */}
        {sparks.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0.8, scale: 1, x: 0, y: 0 }}
            animate={{ opacity: 0, scale: 0.2, x: s.x, y: s.y }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute rounded-full pointer-events-none z-30"
            style={{
              left: s.left,
              top: "35%",
              width: "8px",
              height: "8px",
              backgroundColor: s.color,
              boxShadow: `0 0 10px 3px ${s.color}`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
