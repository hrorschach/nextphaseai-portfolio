"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

// Mark with {{PLACEHOLDER}} the stats you want to verify before going live
const STATS = [
  { value: 10, unit: "+", label: "Clients Served", decimals: 0 },
  { value: 15, unit: "+", label: "Projects Shipped", decimals: 0 }, // {{PLACEHOLDER}} — verify count
  { value: 3, unit: "", label: "AI APIs Integrated", decimals: 0 },
  { value: 2, unit: "", label: "Years Building", decimals: 0 },
];

function CountUp({
  target,
  decimals,
  isActive,
  duration = 1900,
}: {
  target: number;
  decimals: number;
  isActive: boolean;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isActive || started.current) return;
    started.current = true;
    const startTime = Date.now();
    const step = () => {
      const progress = Math.min((Date.now() - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isActive, target, duration, decimals]);

  return <>{decimals > 0 ? count.toFixed(decimals) : Math.round(count)}</>;
}

export default function PerformanceStats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section id="stats" className="relative bg-[#0a0a0a] py-28 md:py-40 overflow-hidden">
      {/* Thin accent top */}
      <motion.div
        className="absolute top-0 left-12 md:left-24 h-px bg-[#7C3AED]"
        initial={{ width: 0 }}
        animate={inView ? { width: "3rem" } : { width: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />

      <div ref={ref} className="max-w-screen-xl mx-auto px-8 md:px-12">
        {/* Label */}
        <motion.p
          className="font-body text-[10px] tracking-[0.38em] uppercase text-[#7C3AED] mb-16 md:mb-24"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          Track Record
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col gap-4"
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.09 }}
            >
              {/* Number + unit */}
              <div className="flex items-end gap-1 leading-none">
                <span className="font-display text-[clamp(3.5rem,8vw,6rem)] font-light text-white leading-none">
                  <CountUp
                    target={stat.value}
                    decimals={stat.decimals}
                    isActive={inView}
                  />
                </span>
                {stat.unit && (
                  <span className="font-body font-light text-2xl text-[#7C3AED] mb-2">
                    {stat.unit}
                  </span>
                )}
              </div>

              <div className="w-8 h-px bg-[rgba(255,255,255,0.08)]" />

              <p className="font-body text-[10px] tracking-[0.22em] uppercase text-[#555550]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Thin accent bottom */}
      <motion.div
        className="absolute bottom-0 right-12 md:right-24 h-px bg-[#7C3AED]"
        initial={{ width: 0 }}
        animate={inView ? { width: "3rem" } : { width: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      />
    </section>
  );
}
