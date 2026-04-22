"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import projects from "../data/projects";

const featured = projects.find((p) => p.featured)!;

const SPECS = [
  { label: "Renderer", value: "CesiumJS 1.114" },
  { label: "Terrain", value: "Google 3D Tiles" },
  { label: "Data layers", value: "Aircraft · Ships · Sats · Seismic" },
  { label: "Backend", value: "Node.js / Express proxy" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

export default function FeaturedProject() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section id="featured" className="relative min-h-screen bg-[#080808] flex items-center overflow-hidden py-24 md:py-0">
      <div
        ref={ref}
        className="w-full max-w-screen-xl mx-auto px-8 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 items-center"
      >
        {/* Left: editorial text */}
        <div className="order-2 md:order-1">
          <motion.p
            className="font-body text-[10px] tracking-[0.38em] uppercase text-[#7C3AED] mb-7"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.6 }}
          >
            Featured Project
          </motion.p>

          <div className="overflow-hidden mb-6">
            <motion.h2
              className="font-display text-[clamp(2.8rem,8vw,5.5rem)] font-semibold text-white leading-none tracking-tight"
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ duration: 0.75, delay: 0.08 }}
            >
              {featured.title}
            </motion.h2>
          </div>

          <motion.p
            className="font-body font-light text-[#777770] text-sm leading-[1.9] max-w-[460px] mb-12"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {featured.description}
          </motion.p>

          {/* Specs */}
          <motion.div
            className="flex flex-col gap-4"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.6, delay: 0.28 }}
          >
            {SPECS.map((spec) => (
              <div key={spec.label} className="flex items-center gap-5">
                <span className="font-body text-[10px] tracking-[0.22em] uppercase text-[#3a3a38] w-28 shrink-0">
                  {spec.label}
                </span>
                <div className="flex-1 h-px bg-[rgba(255,255,255,0.06)]" />
                <span className="font-body font-light text-[13px] text-[#d0cdc8]">
                  {spec.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: screenshot */}
        <motion.div
          className="order-1 md:order-2"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ duration: 0.85, delay: 0.18 }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Corner accents */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-[rgba(124,58,237,0.35)] pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-[rgba(124,58,237,0.35)] pointer-events-none" />
          </div>
        </motion.div>
      </div>

      {/* Decorative rotated label */}
      <div className="absolute right-6 bottom-16 hidden xl:block pointer-events-none">
        <p
          className="font-body text-[8px] tracking-[0.5em] uppercase text-[#1e1e1c]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Real-time geospatial intelligence
        </p>
      </div>
    </section>
  );
}
