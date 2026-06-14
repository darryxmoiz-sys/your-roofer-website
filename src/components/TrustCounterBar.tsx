"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiHome, FiAward, FiShield, FiStar } from "react-icons/fi";

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description: string;
}

const stats: StatItem[] = [
  {
    icon: <FiHome className="w-6 h-6" />,
    value: 847,
    suffix: "",
    label: "Roofs Completed",
    description: "Across Birmingham & West Midlands",
  },
  {
    icon: <FiAward className="w-6 h-6" />,
    value: 23,
    suffix: "",
    label: "Years Trading",
    description: "Est. 2001, family-run business",
  },
  {
    icon: <FiShield className="w-6 h-6" />,
    value: 10,
    suffix: " Year",
    label: "Guarantee",
    description: "Written, transferable warranty",
  },
  {
    icon: <FiStar className="w-6 h-6" />,
    value: 247,
    suffix: "",
    label: "Five-Star Reviews",
    description: "Verified Google & Checkatrade",
  },
];

function AnimatedCounter({
  value,
  suffix,
  prefix,
  inView,
}: {
  value: number;
  suffix: string;
  prefix?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000; // ms
    const steps = 60;
    const increment = value / steps;
    const stepDuration = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span className="num-glow">
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function TrustCounterBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-[#222222] border-y border-[#333] py-12 md:py-16"
      id="trust-counters"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center font-oswald text-xs uppercase tracking-[0.2em] text-[#D4A843] mb-8"
        >
          Trusted by Birmingham Homeowners Since 2001
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Icon ring */}
              <div className="w-12 h-12 rounded-full border border-[#8B2635]/60 bg-[#8B2635]/10 flex items-center justify-center text-[#8B2635] mb-4 group-hover:border-[#D4A843] group-hover:text-[#D4A843] transition-colors duration-300">
                {stat.icon}
              </div>

              {/* Animated number */}
              <div className="font-oswald text-4xl md:text-5xl font-bold text-[#D4A843] mb-1">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  inView={isInView}
                />
              </div>

              {/* Label */}
              <div className="font-oswald text-base md:text-lg font-semibold text-[#F7F5F0] uppercase tracking-wide mb-1">
                {stat.label}
              </div>

              {/* Description */}
              <div className="text-xs text-gray-500 font-inter">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 pt-8 border-t border-[#333] flex flex-wrap justify-center items-center gap-6 text-xs font-oswald uppercase tracking-widest text-gray-500"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4A843]" />
            NFRC Approved
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4A843]" />
            TrustMark Registered
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4A843]" />
            Which? Trusted Trader
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4A843]" />
            Fully Insured £5M+
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4A843]" />
            Free Written Quotes
          </span>
        </motion.div>
      </div>
    </section>
  );
}
