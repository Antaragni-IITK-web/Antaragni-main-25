"use client";

import { motion } from "framer-motion";

export default function ThemeReveal() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <motion.img
        src="/hero-section.png" // put your theme image here
        alt="Antaragni Theme"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay Gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#0c0b26]" />

      {/* Hero Text */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold text-yellow-400 drop-shadow-lg"
        >
          Antaragni 2025
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 1 }}
          className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200"
        >
          The Eternal Duel of Light & Shadow
        </motion.p>
      </div>
    </section>
  );
}
