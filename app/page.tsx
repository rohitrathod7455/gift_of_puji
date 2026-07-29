"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import PasswordScreen from "@/components/PasswordScreen";
import Starfield from "@/components/Starfield";
import DoorScreen from "@/components/DoorScreen";
import MagicalWorld from "@/components/MagicalWorld";

type Scene = "loading" | "password" | "door" | "magical-world";

export default function Home() {
  const [scene, setScene] = useState<Scene>("loading");

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Shared Ambient Background Starfield */}
      <Starfield />

      {/* Cinematic Scene Transition Wiring */}
      <AnimatePresence mode="wait">
        {scene === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative z-10"
          >
            <LoadingScreen onComplete={() => setScene("password")} />
          </motion.div>
        )}

        {scene === "password" && (
          <motion.div
            key="password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative z-10"
          >
            <PasswordScreen onUnlock={() => setScene("door")} />
          </motion.div>
        )}

        {scene === "door" && (
          <motion.div
            key="door"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative z-10"
          >
            <DoorScreen onEnter={() => setScene("magical-world")} />
          </motion.div>
        )}

        {scene === "magical-world" && (
          <motion.div
            key="magical-world"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative z-10"
          >
            <MagicalWorld />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
