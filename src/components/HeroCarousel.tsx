"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  { image: "/images/mm-banner-2025.png", alt: "Mix&Match" },
  { image: "/images/three-banner.png", alt: "Three Offer" },
  { image: "/images/o2-banner.png", alt: "O2 Banner" },
  { image: "/images/HP-Cables-M&M-Banner.png", alt: "Even better cables" },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="relative w-full mb-1 overflow-hidden border border-[rgb(221,221,221)] rounded-sm">
      <div 
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full flex-shrink-0">
            <Image
              src={slide.image}
              alt={slide.alt}
              width={1110}
              height={370}
              priority={index === 0}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>
      
      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              activeIndex === i ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}