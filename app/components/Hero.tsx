"use client";
import { useRef } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-[#080808]">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        autoPlay
        muted
        loop
        playsInline
        src="/globe-ui-video.mp4"
      />

      {/* Dark overlay to ensure text legibility */}
      <div className="absolute inset-0 bg-[#080808]/40" />

      {/* Hero copy — centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        <motion.p
          className="font-body text-[10px] tracking-[0.42em] uppercase text-[#7C3AED] mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          NextPhase AI
        </motion.p>

        <motion.h1
          className="font-display font-semibold text-white leading-none tracking-tight mb-5"
          style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: "easeOut" }}
        >
          Holman Rorschach
        </motion.h1>

        <motion.p
          className="font-body font-light text-[#888880] text-base md:text-lg tracking-wide max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.65 }}
        >
          Building AI-powered products that ship.
        </motion.p>
      </div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #080808 0%, rgba(8,8,8,0.6) 50%, transparent 100%)",
        }}
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        <span className="font-body text-[9px] tracking-[0.3em] uppercase text-[#333330]">
          Scroll
        </span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-[#7C3AED] to-transparent"
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
