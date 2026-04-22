"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function BrandPhilosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section id="about" className="relative min-h-screen bg-[#080808] flex items-center justify-center overflow-hidden">
      {/* Vertical accent thread */}
      <motion.div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-px"
        style={{ background: "linear-gradient(to bottom, transparent, #7C3AED, transparent)" }}
        initial={{ height: 0 }}
        animate={inView ? { height: "10rem" } : { height: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      <div ref={ref} className="max-w-screen-xl mx-auto px-8 md:px-12 py-32 text-center">
        <motion.p
          className="font-body text-[10px] tracking-[0.38em] uppercase text-[#7C3AED] mb-16"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          About
        </motion.p>

        <motion.h2
          className="font-display font-light text-white leading-tight max-w-4xl mx-auto mb-12"
          style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
        >
          Sophomore studying Economics at{" "}
          <span className="italic text-[#666660]">UT Austin</span>,
          <br />building in AI on the side.
        </motion.h2>

        <motion.div
          className="w-8 h-px bg-[#7C3AED] mx-auto mb-12"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        />

        <motion.p
          className="font-body font-light text-sm leading-[2] text-[#555550] max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          I founded NextPhase AI to deliver AI-integrated web products to paying
          clients — 10+ shipped so far, ranging from gym owners to small businesses.
          This summer I'm joining MRE Consulting (Infosys) as a software engineering
          intern. I work across the full stack: from React frontends to Node.js
          backends to Claude API integrations.
        </motion.p>
      </div>

      {/* Right vertical line */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-40 hidden xl:block pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.04), transparent)" }}
      />
    </section>
  );
}
