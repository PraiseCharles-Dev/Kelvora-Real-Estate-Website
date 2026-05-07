"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "Aurelian Estates understood our vision before we could articulate it ourselves. The property they found for us in Malibu is beyond what we imagined possible. Their discretion and expertise are unmatched.",
    name: "Alexander & Victoria Chen",
    title: "Tech Entrepreneur & Philanthropist",
    location: "Acquired in Malibu, CA",
  },
  {
    id: 2,
    quote:
      "In thirty years of collecting properties across four continents, I have never encountered a brokerage that combines such refined taste with such relentless attention to detail. Aurelian is simply in a class of their own.",
    name: "Sir Edward Harrington III",
    title: "International Art Collector",
    location: "Acquired in Manhattan, NY",
  },
  {
    id: 3,
    quote:
      "The team orchestrated the acquisition of our Beverly Hills estate with an elegance that matched the property itself. From the first private viewing to the final signature, every moment was impeccable.",
    name: "Isabelle Montague-Duval",
    title: "Fashion House Founder",
    location: "Acquired in Beverly Hills, CA",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="testimonials"
      className="relative py-28 lg:py-40 bg-surface overflow-hidden"
    >
      <div className="section-divider" />

      {/* Decorative quotes */}
      <div
        className="absolute top-20 left-10 text-[200px] lg:text-[300px] font-light text-gold/[0.03] leading-none select-none pointer-events-none"
        style={{ fontFamily: "var(--font-editorial)" }}
      >
        &ldquo;
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 pt-12 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20">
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
            Client Voices
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Words of <span className="italic text-gold/80">Distinction</span>
          </motion.h2>
        </div>

        {/* Testimonial Content */}
        <div className="relative min-h-[320px] lg:min-h-[280px]">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={false}
              animate={{
                opacity: active === i ? 1 : 0,
                y: active === i ? 0 : 20,
                pointerEvents: active === i ? "auto" : "none",
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center text-center"
            >
              <blockquote
                className="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed text-text-primary/90 max-w-3xl"
                style={{ fontFamily: "var(--font-editorial)" }}
              >
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-10">
                <div className="gold-line mx-auto mb-6" />
                <p
                  className="text-lg tracking-wide text-text-primary"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {testimonial.name}
                </p>
                <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted mt-2">
                  {testimonial.title}
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold/50 mt-1">
                  {testimonial.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-4 mt-16">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-500 ${
                active === i
                  ? "w-12 h-px bg-gold"
                  : "w-6 h-px bg-gold/20 hover:bg-gold/40"
              }`}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="section-divider mt-12" />
    </section>
  );
}
