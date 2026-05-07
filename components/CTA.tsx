"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-28 lg:py-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/cta-bg.png"
          alt="Luxury beachfront estate"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div
        ref={ref}
        className="relative z-10 max-w-[900px] mx-auto px-6 lg:px-12 text-center"
      >
        {/* Gold diamond accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={isInView ? { opacity: 1, scale: 1, rotate: 45 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-4 h-4 border border-gold/50 mx-auto mb-10"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[11px] tracking-[0.5em] uppercase text-gold mb-6"
        >
          Begin Your Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight leading-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Your Next <span className="italic text-gold">Masterpiece</span>
          <br />
          Awaits
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 text-base lg:text-lg text-text-secondary max-w-xl mx-auto font-light leading-relaxed"
          style={{ fontFamily: "var(--font-editorial)" }}
        >
          Schedule a private consultation with our senior advisors. Every
          inquiry is handled with absolute discretion and personalized
          attention.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#" className="btn-gold-filled">
            Schedule Consultation
          </a>
          <a href="tel:+18005551234" className="btn-gold">
            +1 (800) 555-1234
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-text-muted">
            ★ Forbes Global Properties
          </span>
          <span className="text-gold/20">|</span>
          <span className="text-[9px] tracking-[0.3em] uppercase text-text-muted">
            ★ Robb Report Best of the Best
          </span>
          <span className="text-gold/20 hidden sm:inline">|</span>
          <span className="text-[9px] tracking-[0.3em] uppercase text-text-muted">
            ★ Luxury Portfolio International
          </span>
        </motion.div>
      </div>
    </section>
  );
}
