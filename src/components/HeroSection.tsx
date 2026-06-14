"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiPhone, FiCheckCircle, FiShield } from "react-icons/fi";
import { MdVerified } from "react-icons/md";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: background moves slower than scroll
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  // Foreground text fades out as user scrolls
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-12%"]);

  return (
    <section
      ref={ref}
      className="relative w-full h-screen min-h-[600px] max-h-[1000px] overflow-hidden"
      id="hero"
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: bgY }}
      >
        <div
          className="w-full h-[120%] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
      </motion.div>

      {/* Dark gradient overlay — layered for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

      {/* Brick red accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8B2635] via-[#C0392B] to-[#8B2635]" />

      {/* Hero content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 flex flex-col items-start justify-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        {/* Trust pill badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          <span className="trust-badge">
            <MdVerified className="w-3.5 h-3.5" />
            NFRC Approved
          </span>
          <span className="trust-badge">
            <FiShield className="w-3.5 h-3.5" />
            TrustMark Registered
          </span>
          <span className="trust-badge">
            <FiCheckCircle className="w-3.5 h-3.5" />
            10-Year Guarantee
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-oswald text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#F7F5F0] leading-tight max-w-4xl uppercase tracking-tight"
        >
          Expert Roofing in{" "}
          <span className="text-[#D4A843] relative">
            Birmingham
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-[#8B2635] rounded" />
          </span>
          <br />
          <span className="text-[#F7F5F0]">— Guaranteed Work</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed font-inter"
        >
          Birmingham&apos;s most trusted roofing contractors. NFRC approved,
          fully insured, and backed by a{" "}
          <strong className="text-[#D4A843]">10-year written guarantee</strong>.
          From emergency repairs to complete re-roofing — we cover Birmingham
          and the wider West Midlands.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a
            href="#contact"
            className="btn-gold text-center text-base sm:text-lg px-8 py-4"
          >
            📋 Free Roof Inspection
          </a>
          <a
            href="tel:01210000000"
            className="btn-red text-center text-base sm:text-lg px-8 py-4 flex items-center justify-center gap-2"
          >
            <FiPhone className="w-5 h-5" />
            Emergency Call — 24/7
          </a>
        </motion.div>

        {/* Social proof micro-line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-8 flex items-center gap-4"
        >
          {/* Star rating */}
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg
                key={s}
                className="w-4 h-4 text-[#D4A843]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-gray-300 text-sm font-inter">
            <strong className="text-[#F7F5F0]">4.9/5</strong> from 247 verified
            reviews
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs font-oswald uppercase tracking-widest text-gray-400">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-0.5 h-8 bg-gradient-to-b from-[#D4A843] to-transparent rounded"
        />
      </motion.div>
    </section>
  );
}
