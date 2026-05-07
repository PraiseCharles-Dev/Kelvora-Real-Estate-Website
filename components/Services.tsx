"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "Private Acquisitions",
    description:
      "Discreet access to off-market trophy properties and pre-market opportunities, reserved exclusively for our vetted clientele.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="0.8">
        <rect x="4" y="4" width="24" height="24" rx="2" />
        <path d="M4 12h24" />
        <circle cx="16" cy="20" r="3" />
        <path d="M16 17v-5" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Portfolio Curation",
    description:
      "Strategic real estate portfolio management across global markets, optimized for legacy wealth preservation and growth.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M6 28V12l10-8 10 8v16H6z" />
        <path d="M12 28V20h8v8" />
        <path d="M2 14l14-10 14 10" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Concierge Sales",
    description:
      "White-glove marketing and sales orchestration for exceptional properties, leveraging our global network of ultra-high-net-worth buyers.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="0.8">
        <circle cx="16" cy="12" r="6" />
        <path d="M6 28c0-5.523 4.477-10 10-10s10 4.477 10 10" />
        <path d="M22 10l3-3M24 7l-2 2" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Design & Architecture",
    description:
      "Bespoke interior design and architectural consultation, transforming exceptional spaces into irreplaceable works of art.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M16 4L4 28h24L16 4z" />
        <path d="M16 4v24" />
        <path d="M10 16h12" />
        <path d="M7 22h18" />
      </svg>
    ),
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative p-8 lg:p-10 border border-gold-border hover:border-gold/40 bg-gradient-to-br from-surface/50 to-transparent transition-all duration-700"
    >
      {/* Number */}
      <span
        className="absolute top-6 right-6 text-5xl font-light text-gold/[0.06] group-hover:text-gold/[0.12] transition-colors duration-700"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {service.number}
      </span>

      {/* Icon */}
      <div className="text-gold/50 group-hover:text-gold transition-colors duration-500 mb-6">
        {service.icon}
      </div>

      {/* Content */}
      <h3
        className="text-xl lg:text-2xl font-light tracking-wide mb-4 group-hover:text-gold transition-colors duration-500"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {service.title}
      </h3>
      <p className="text-sm text-text-muted leading-relaxed group-hover:text-text-secondary transition-colors duration-500">
        {service.description}
      </p>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-700" />
    </motion.div>
  );
}

export default function Services() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20 lg:mb-28">
          <motion.div
            initial={{ width: 0 }}
            animate={headerInView ? { width: 60 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="h-px bg-gold mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[11px] tracking-[0.5em] uppercase text-gold mb-6"
          >
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Exclusive <span className="italic text-gold/80">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 text-text-secondary max-w-lg mx-auto font-light leading-relaxed"
          >
            A comprehensive suite of bespoke services designed for the
            world&apos;s most discerning property connoisseurs.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
