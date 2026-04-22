"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Featured", href: "#featured" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        animate={{
          backgroundColor: scrolled ? "rgba(8,8,8,0.93)" : "rgba(0,0,0,0)",
          borderBottomColor: scrolled
            ? "rgba(255,255,255,0.06)"
            : "rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        style={{
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
          backdropFilter: scrolled ? "blur(18px)" : "none",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-12 py-6 flex items-center justify-between">
          {/* Wordmark */}
          <a
            href="#home"
            className="font-display text-sm font-semibold tracking-[0.22em] uppercase text-white"
          >
            Holman Rorschach
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-body font-light text-[11px] tracking-[0.22em] uppercase text-[#888880] hover:text-white transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative z-50 flex flex-col gap-[5px] p-1"
            aria-label="Toggle menu"
          >
            <motion.span
              className="block h-px w-6 bg-white origin-center"
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="block h-px w-6 bg-white"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-px w-6 bg-white origin-center"
              animate={
                mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.25 }}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#080808] flex flex-col items-center justify-center md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col items-center gap-9">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-4xl font-light tracking-[0.2em] text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
                >
                  {label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="absolute bottom-12 flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42, duration: 0.4 }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-[#333330]">
                Austin, TX
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
