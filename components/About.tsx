"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const stats = [
  { value: "$12B+", label: "Portfolio Value" },
  { value: "200+", label: "Exclusive Listings" },
  { value: "40+", label: "Years of Legacy" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 lg:py-40 bg-surface">
      {/* Subtle top border */}
      <div className="section-divider" />

      <div
        ref={ref}
        className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Editorial Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/about.png"
                alt="Luxury interior by Aurelian Estates"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent" />
            </div>

            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-gold/20" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-gold/20" />

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-8 -right-4 lg:-right-12 glass-dark px-8 py-6"
            >
              <p
                className="text-3xl lg:text-4xl font-light gold-gradient-text"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Est. 1984
              </p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-text-muted mt-1">
                Four Decades of Excellence
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Editorial Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="gold-line mb-8" />
            <p className="text-[11px] tracking-[0.5em] uppercase text-gold mb-6">
              Our Legacy
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Defining Luxury
              <br />
              <span className="italic text-gold/80">Since 1984</span>
            </h2>

            <div className="space-y-6 mb-12">
              <p
                className="text-lg lg:text-xl text-text-secondary font-light leading-relaxed"
                style={{ fontFamily: "var(--font-editorial)" }}
              >
                For four decades, Aurelian Estates has set the standard for
                ultra-luxury real estate. We don&apos;t merely sell properties — we
                curate lifestyles of extraordinary distinction.
              </p>
              <p className="text-sm text-text-muted leading-relaxed">
                Our intimate understanding of the world&apos;s most coveted
                addresses, combined with an unwavering commitment to
                discretion, has earned the trust of the global elite. Every
                transaction is a bespoke experience, tailored with the
                precision and care that our clients deserve.
              </p>
            </div>

            <a href="#services" className="btn-gold">
              Discover Our Approach
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 7H11M11 7L8 4M11 7L8 10"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-28 lg:mt-36 pt-16 border-t border-gold-border"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <p
                className="text-3xl lg:text-4xl font-light gold-gradient-text mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-text-muted">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Subtle bottom border */}
      <div className="section-divider mt-12" />
    </section>
  );
}
