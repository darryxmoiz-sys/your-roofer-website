"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MdRoofing,
  MdWater,
  MdPlumbing,
  MdConstruction,
  MdWarning,
  MdFireplace,
} from "react-icons/md";

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

const services: ServiceCard[] = [
  {
    icon: <MdRoofing className="w-8 h-8" />,
    title: "Roof Tiling & Slating",
    description:
      "Complete re-roofing, tile replacement, and slate repairs using premium materials. We work with all tile types — concrete, clay, and natural slate — to match your home's existing appearance.",
    badge: "Most Popular",
  },
  {
    icon: <MdWater className="w-8 h-8" />,
    title: "Flat Roofs",
    description:
      "EPDM rubber, GRP fibreglass, and felt flat roofing systems installed to BS 8217. Ideal for extensions, garages, and commercial buildings. Fully waterproofed and guaranteed.",
  },
  {
    icon: <MdPlumbing className="w-8 h-8" />,
    title: "Guttering & Drainage",
    description:
      "UPVC and cast iron gutter replacement, downpipe repairs, and full fascia-to-drain surveys. We clear blockages, fix leaks, and install high-capacity gutters to protect your home.",
  },
  {
    icon: <MdConstruction className="w-8 h-8" />,
    title: "Fascias & Soffits",
    description:
      "Rotting timber fascias are a leading cause of roof failure. We replace deteriorating boards with long-life UPVC or hardwood, sealed and ventilated to current building regulations.",
  },
  {
    icon: <MdWarning className="w-8 h-8" />,
    title: "Emergency Repairs",
    description:
      "Storm damage, sudden leaks, or missing tiles after high winds? Our 24/7 emergency team is on call across Birmingham. We triage, make safe, and repair — same day where possible.",
    badge: "24/7 Available",
  },
  {
    icon: <MdFireplace className="w-8 h-8" />,
    title: "Chimney Work",
    description:
      "Repointing, rebuilding, lead flashing, chimney cap replacement, and full stack removal. All chimney work is carried out by specialist masons and signed off with a structural report.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ServicesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="py-20 md:py-28 bg-[#1C1C1C]"
      id="services"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-oswald text-xs uppercase tracking-[0.2em] text-[#D4A843] mb-3">
            What We Do
          </p>
          <h2 className="font-oswald text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5F0] uppercase tracking-tight gold-underline mx-auto inline-block">
            Our Roofing Services
          </h2>
          <p className="mt-6 text-gray-400 text-base md:text-lg max-w-2xl mx-auto font-inter leading-relaxed">
            From minor repairs to complete roof replacements, our NFRC-approved
            team delivers every job on time and on budget — with no hidden
            costs.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="service-card p-6 md:p-8 flex flex-col gap-4 relative cursor-default"
            >
              {/* Badge */}
              {service.badge && (
                <span className="absolute top-4 right-4 text-[10px] font-oswald uppercase tracking-widest bg-[#8B2635] text-[#F7F5F0] px-2.5 py-1 rounded-full">
                  {service.badge}
                </span>
              )}

              {/* Icon */}
              <div className="w-14 h-14 rounded-lg bg-[#8B2635]/15 border border-[#8B2635]/30 flex items-center justify-center text-[#8B2635] group-hover:bg-[#8B2635]/25 transition-colors">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-oswald text-xl font-bold text-[#F7F5F0] uppercase tracking-wide leading-tight">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed font-inter flex-1">
                {service.description}
              </p>

              {/* CTA link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[#D4A843] font-oswald text-sm uppercase tracking-wider hover:gap-3 transition-all duration-200 mt-2"
              >
                Get a Free Quote
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-[#222222] border border-[#333] rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-oswald text-2xl md:text-3xl font-bold text-[#F7F5F0] uppercase">
              Not sure what you need?
            </h3>
            <p className="text-gray-400 mt-1 font-inter text-sm md:text-base">
              Book a free roof survey. We&apos;ll give you an honest assessment
              — no hard sell, no obligation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a href="#contact" className="btn-gold text-center">
              Free Survey
            </a>
            <a
              href="tel:01210000000"
              className="btn-outline-red text-center flex items-center justify-center gap-2"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
