'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

interface CarouselSlide {
  image: string;
  alt: string;
}

const slides: CarouselSlide[] = [
  {
    image: '/images/mm-banner-2025.png',
    alt: 'Mix&Match',
  },
  {
    image: '/images/three-banner.png',
    alt: 'Three Offer',
  },
  {
    image: '/images/o2-banner.png',
    alt: 'O2 Banner',
  },
  {
    image: '/images/HP Cables M&M Banner.png',
    alt: 'Even better cables',
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        marginBottom: '4px',
        overflow: 'visible',
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          border: '1px solid rgb(221, 221, 221)',
        }}
      >
        <div
          style={{
            display: 'flex',
            transform: `translateX(-${activeIndex * 100}%)`,
            transition: 'transform 0.6s ease-in-out',
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              style={{
                width: '100%',
                flexShrink: 0,
                display: 'block',
              }}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                width={1200}
                height={400}
                priority={index === 0}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'cover',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '8px',
          zIndex: 2,
        }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor:
                activeIndex === index
                  ? 'rgba(255, 255, 255, 1)'
                  : 'rgba(255, 255, 255, 0.5)',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}
