"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const properties = [
  {
    id: 1,
    title: "Villa Serenità",
    location: "Malibu, California",
    price: "$48,500,000",
    beds: 7,
    baths: 9,
    sqft: "14,200",
    image: "/images/property-1.png",
    tag: "New Listing",
  },
  {
    id: 2,
    title: "The Obsidian Penthouse",
    location: "Manhattan, New York",
    price: "$62,000,000",
    beds: 5,
    baths: 7,
    sqft: "11,800",
    image: "/images/property-2.png",
    tag: "Exclusive",
  },
  {
    id: 3,
    title: "Château Lumière",
    location: "Beverly Hills, California",
    price: "$85,000,000",
    beds: 10,
    baths: 14,
    sqft: "22,500",
    image: "/images/property-3.png",
    tag: "Trophy Estate",
  },
];

function PropertyCard({
  property,
  index,
}: {
  property: (typeof properties)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group card-luxury overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Tag */}
        <div className="absolute top-5 left-5">
          <span className="inline-block px-4 py-1.5 text-[9px] tracking-[0.3em] uppercase bg-gold/90 text-background font-medium">
            {property.tag}
          </span>
        </div>

        {/* Price on image */}
        <div className="absolute bottom-5 left-5">
          <p
            className="text-2xl lg:text-3xl font-light text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {property.price}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 lg:p-8">
        <h3
          className="text-xl lg:text-2xl font-light tracking-wide mb-2 group-hover:text-gold transition-colors duration-500"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {property.title}
        </h3>
        <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted mb-6">
          {property.location}
        </p>

        {/* Specs */}
        <div className="flex items-center gap-6 pt-6 border-t border-gold-border">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold/60">
              <path d="M3 22V8l9-6 9 6v14H3z" />
              <path d="M9 22V12h6v10" />
            </svg>
            <span className="text-xs text-text-secondary">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold/60">
              <path d="M4 12h16a2 2 0 012 2v2a2 2 0 01-2 2H4V12z" />
              <path d="M6 12V6a2 2 0 012-2h2a2 2 0 012 2v6" />
              <path d="M4 18v2M20 18v2" />
            </svg>
            <span className="text-xs text-text-secondary">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold/60">
              <rect x="3" y="3" width="18" height="18" rx="1" />
              <path d="M3 12h18" />
              <path d="M12 3v18" />
            </svg>
            <span className="text-xs text-text-secondary">{property.sqft} Sq Ft</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProperties() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="properties" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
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
            Curated Collection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Featured <span className="italic text-gold/80">Properties</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 text-text-secondary max-w-lg mx-auto font-light leading-relaxed"
          >
            Each residence in our portfolio is a masterwork of architecture,
            design, and uncompromising quality.
          </motion.p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {properties.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16 lg:mt-20"
        >
          <a href="#" className="btn-gold">
            View Full Collection
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7H11M11 7L8 4M11 7L8 10" stroke="currentColor" strokeWidth="1" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
