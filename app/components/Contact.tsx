"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const field = "w-full bg-transparent border-0 border-b border-[rgba(255,255,255,0.09)] pb-3 text-[#f0ede8] font-body font-light text-sm outline-none placeholder:text-[#252522] focus:border-[rgba(124,58,237,0.35)] transition-colors duration-400";

  return (
    <section id="contact" className="bg-[#0a0a0a] py-28 md:py-44">
      <div
        ref={ref}
        className="max-w-screen-xl mx-auto px-8 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-12"
      >
        {/* Left: copy */}
        <div>
          <motion.p
            className="font-body text-[10px] tracking-[0.38em] uppercase text-[#7C3AED] mb-6"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.6 }}
          >
            Contact
          </motion.p>

          <motion.h2
            className="font-display font-light text-white leading-tight mb-8"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            Let&apos;s
            <br />
            <span className="italic text-[#666660]">connect</span>
          </motion.h2>

          <motion.p
            className="font-body font-light text-sm text-[#444440] leading-[1.9] max-w-[340px]"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Open to full-time roles, consulting projects, and interesting
            conversations. Drop a note and I&apos;ll get back to you.
          </motion.p>
        </div>

        {/* Right: form */}
        <motion.form
          className="flex flex-col gap-9"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ duration: 0.7, delay: 0.22 }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block font-body text-[10px] tracking-[0.25em] uppercase text-[#333330] mb-3">
              Full Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={field}
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block font-body text-[10px] tracking-[0.25em] uppercase text-[#333330] mb-3">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={field}
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block font-body text-[10px] tracking-[0.25em] uppercase text-[#333330] mb-3">
              Message
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${field} resize-none`}
              placeholder="Your message..."
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="group flex items-center gap-5 font-body text-[11px] tracking-[0.3em] uppercase text-white hover:text-[#7C3AED] transition-colors duration-300"
            >
              <span>Send Message</span>
              <span className="block h-px w-8 bg-[#7C3AED] transition-all duration-400 group-hover:w-14" />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
