"use client";

import { motion } from "framer-motion";
import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingButtons() {
  return (
    <>
      {/* Desktop / tablet floating buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 hidden sm:flex">
        {/* WhatsApp */}
        <motion.a
          href="https://wa.me/441210000000"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.4, ease: "easeOut" }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="whatsapp-pulse w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-black/40"
        >
          <FaWhatsapp className="w-7 h-7 text-white" />
        </motion.a>

        {/* Phone */}
        <motion.a
          href="tel:01210000000"
          aria-label="Call us now"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.15, duration: 0.4, ease: "easeOut" }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-[#C0392B] flex items-center justify-center shadow-lg shadow-black/40"
        >
          <FiPhone className="w-6 h-6 text-white" />
        </motion.a>
      </div>

      {/* Mobile sticky emergency call bar */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4, ease: "easeOut" }}
        className="fixed bottom-0 left-0 right-0 z-40 sm:hidden"
      >
        <div className="flex">
          <a
            href="https://wa.me/441210000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-oswald text-sm uppercase tracking-widest py-4"
          >
            <FaWhatsapp className="w-5 h-5" />
            WhatsApp
          </a>
          <a
            href="tel:01210000000"
            className="flex-1 flex items-center justify-center gap-2 bg-[#C0392B] text-white font-oswald text-sm uppercase tracking-widest py-4 animate-pulse_slow"
          >
            <FiPhone className="w-5 h-5" />
            Emergency Call
          </a>
        </div>
      </motion.div>

      {/* Spacer so mobile sticky bar doesn't overlap content */}
      <div className="h-16 sm:hidden" aria-hidden="true" />
    </>
  );
}
