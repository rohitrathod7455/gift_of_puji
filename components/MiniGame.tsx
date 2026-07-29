import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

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
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const balloons: Balloon[] = [
    { id: 1, color: "#ec4899", gradient: "from-pink-400 to-pink-600", x: "12%", yStart: 250, swayRange: 15, duration: 4.2, delay: 0.2 },
    { id: 2, color: "#a855f7", gradient: "from-purple-400 to-purple-600", x: "30%", yStart: 210, swayRange: 20, duration: 5.0, delay: 0.8 },
    { id: 3, color: "#06b6d4", gradient: "from-cyan-400 to-cyan-600", x: "50%", yStart: 260, swayRange: 18, duration: 4.5, delay: 0.0 },
    { id: 4, color: "#f97316", gradient: "from-orange-400 to-orange-600", x: "70%", yStart: 220, swayRange: 22, duration: 5.5, delay: 1.1 },
    { id: 5, color: "#84cc16", gradient: "from-lime-400 to-lime-600", x: "88%", yStart: 240, swayRange: 16, duration: 4.8, delay: 0.5 },
  ];

  const poppedCount = Object.values(popped).filter(Boolean).length;
  const isUnlocked = poppedCount === 5;

  useEffect(() => {
    if (isUnlocked) {
      setIsLetterOpen(true);
    }
  }, [isUnlocked]);

  const handlePop = (balloon: Balloon) => {
    if (popped[balloon.id]) return;

    // 1. Set as popped
    setPopped((prev) => ({ ...prev, [balloon.id]: true }));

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
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-20 px-6 z-20 w-full min-h-[600px] overflow-hidden select-none">
      {/* Import Caveat font for handwriting letter style */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');
        .font-handwritten {
          font-family: 'Caveat', cursive;
        }
      `,
        }}
      />

      {/* Game Counter Header */}
      <div className="text-center mb-12">
        <h2 className="text-sm md:text-base tracking-[0.25em] font-mono uppercase font-light text-zinc-400">
          Pop the balloons to unlock a secret
        </h2>
        <p className="mt-3 text-2xl font-semibold font-mono tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]">
          {poppedCount}/5
        </p>
      </div>

      {/* Balloons Playfield container */}
      <div className="relative w-full max-w-4xl h-[400px] border border-white/5 bg-white/2 rounded-2xl overflow-hidden backdrop-blur-[1px]">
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

        {/* Secret card reveal inside container */}
        <AnimatePresence>
          {isUnlocked && isLetterOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/85 backdrop-blur-sm"
            >
              {/* Old Letter Container */}
              <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="relative w-full max-w-xl max-h-[80vh] overflow-y-auto letter-scrollbar bg-[#fdfbf7] text-[#3d2f26] p-8 md:p-12 rounded-lg border-8 border-[#f4eedb] outline outline-2 outline-[#c8bba6] outline-offset-[-6px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col select-text"
              >
                {/* Scrollbar CSS */}
                <style dangerouslySetInnerHTML={{ __html: `
                  .letter-scrollbar::-webkit-scrollbar {
                    width: 6px;
                  }
                  .letter-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                  }
                  .letter-scrollbar::-webkit-scrollbar-thumb {
                    background: #c8bba6;
                    border-radius: 3px;
                  }
                `}} />

                {/* Close Button */}
                <button
                  onClick={() => setIsLetterOpen(false)}
                  className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full transition-colors duration-200 cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#8a7662]" />
                </button>

                {/* Wax seal or decorative heading */}
                <div className="flex flex-col items-center mb-6 border-b border-[#ebdccb] pb-4">
                  <div className="w-9 h-9 rounded-full bg-[#a33835] shadow-[0_2px_6px_rgba(0,0,0,0.3)] flex items-center justify-center text-amber-200 font-serif text-sm font-bold mb-2 select-none">
                    D
                  </div>
                  <h3 className="text-xs font-mono tracking-[0.3em] uppercase text-[#8a7662] select-none">
                    A Secret Unlocked
                  </h3>
                </div>

                {/* Heartfelt Letter Contents */}
                <div className="space-y-6 text-[#4a3b32] text-xl md:text-2xl leading-relaxed text-left font-handwritten px-2">
                  <p>Dishu,</p>
                  <p>
                    You have a beautiful divine soul; I like the way you
                    are... stay as you want to just be happy forever and ever and
                    ever; because thats what matters to me ...the moment you spent
                    with me were best and i will always remember those moments as
                    moments of joy...
                  </p>
                  <p>
                    And i know we will continue to stay happy ,
                    facing few glitches which will come in your way in my way but
                    yeah in the end sab theek hi hoga and accha hoga ... because
                    tu tu hai yaar ... tu kaisi bhi rehle pyaari hi lgegi ...
                    gussa krle ya role ya rude behave krle i know how much you
                    actually cares and you are actually a best combo of cuteness ,
                    gorgeously gorgeousness , hotness , divineness and purity
                    ...and I actually admires you ... cuz you are the best and
                    deserves everything in my frame of reference...💛
                  </p>
                  <p>
                    Maybe one day years from now, you'll forget most of the gifts, the
                    wishes, and even this message. But I hope you never forget one
                    thing: somewhere in this world, there is someone who will
                    always believe that meeting you was one of the luckiest things
                    that ever happened to him.
                  </p>
                  <p className="border-t border-[#ebdccb] pt-4 mt-6">
                    Happy Birthday. Stay exactly the
                    way you are, because in my little corner of the universe,
                    you're already the best thing about it. Happy Birthday! 💫💖
                  </p>
                </div>

                {/* Subtext signature */}
                <span className="mt-8 text-[10px] font-mono tracking-[0.2em] text-[#8a7662]/60 uppercase font-light text-center select-none">
                  With all the love
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {isUnlocked && !isLetterOpen && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => setIsLetterOpen(true)}
          className="mt-6 px-6 py-2.5 bg-gradient-to-r from-amber-400/80 to-yellow-500/80 hover:from-amber-400 hover:to-yellow-500 text-zinc-950 rounded-xl font-mono text-xs tracking-widest uppercase font-semibold shadow-[0_0_15px_rgba(251,191,36,0.3)] transition-all duration-300 active:scale-95 cursor-pointer z-30"
        >
          Reopen Secret Letter
        </motion.button>
      )}
    </div>
  );
}
