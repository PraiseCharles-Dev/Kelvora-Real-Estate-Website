"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const footerLinks = {
  Properties: [
    "New Listings",
    "Waterfront",
    "Penthouses",
    "Estates",
    "International",
  ],
  Services: [
    "Private Acquisitions",
    "Portfolio Curation",
    "Concierge Sales",
    "Design & Architecture",
  ],
  Company: ["About Us", "Our Team", "Press", "Careers", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer className="relative bg-surface pt-24 lg:pt-32 pb-8">
      <div className="section-divider" />

      <div ref={ref} className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border border-gold/40 rotate-45 flex items-center justify-center">
                <div className="w-3 h-3 bg-gold/60 rotate-45" />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-lg tracking-[0.3em] uppercase font-light"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Aurelian
                </span>
                <span className="text-[9px] tracking-[0.5em] uppercase text-gold/60">
                  Estates
                </span>
              </div>
            </div>
            <p className="text-sm text-text-muted leading-relaxed max-w-xs mb-8">
              The world&apos;s premier ultra-luxury real estate advisory.
              Curating extraordinary residences for exceptional individuals
              since 1984.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {["Instagram", "LinkedIn", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 border border-gold-border flex items-center justify-center text-text-muted hover:text-gold hover:border-gold/40 transition-all duration-500"
                  aria-label={social}
                >
                  <span className="text-[9px] tracking-wider uppercase">
                    {social.slice(0, 2)}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h4 className="text-[10px] tracking-[0.4em] uppercase text-gold/70 mb-6">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-text-muted hover:text-gold transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-b border-gold-border py-12 mb-12 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div>
            <p
              className="text-lg font-light tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Receive Our Private Collection
            </p>
            <p className="text-xs text-text-muted mt-1">
              Exclusive listings delivered to your inbox. By invitation only.
            </p>
          </div>
          <div className="flex w-full lg:w-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 lg:w-72 bg-transparent border border-gold-border px-5 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold/40 transition-colors"
              id="newsletter-email"
            />
            <button className="px-8 py-3 bg-gold/10 border border-l-0 border-gold-border text-[10px] tracking-[0.3em] uppercase text-gold hover:bg-gold/20 transition-all duration-300">
              Subscribe
            </button>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-text-muted">
          <p>
            © {new Date().getFullYear()} Aurelian Estates. All rights reserved.
          </p>
          <p className="tracking-[0.2em] uppercase">
            Crafted with precision in Los Angeles, CA
          </p>
        </div>
      </div>
    </footer>
  );
}
