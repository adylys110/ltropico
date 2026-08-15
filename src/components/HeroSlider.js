'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const SLIDES = [
  { src: '/assets/pemandangan/1.jpg', alt: 'L\'Tropico suasana malam' },
  { src: '/assets/pemandangan/3.jpg', alt: 'L\'Tropico outdoor lounge' },
  { src: '/assets/pemandangan/4.jpg', alt: 'L\'Tropico beach vibes' },
  { src: '/assets/pemandangan/6.jpg', alt: 'L\'Tropico venue' },
  { src: '/assets/pemandangan/7.jpg', alt: 'L\'Tropico tropical sunset' },
];

const INTERVAL = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState({});

  const goTo = useCallback((idx) => {
    setCurrent(idx);
  }, []);

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="hero">
      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
          aria-hidden={i !== current}
        />
      ))}

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content container">
        <div className="hero-badge animate-fadeInUp anim-delay-1">
          <div className="hero-dot" />
          <span>Buka 15:00 — 22:00 WIB · Medan, Sumatera Utara</span>
        </div>

        <h1 className="heading-hero hero-title animate-fadeInUp anim-delay-2">
          Beach <em>Club</em><br />di Tengah Kota
        </h1>

        <p className="hero-subtitle animate-fadeInUp anim-delay-3">
          Cafe & Lounge tropis dengan pasir putih, live music, dan pengalaman bersantai terbaik di Medan.
        </p>

        <div className="hero-actions animate-fadeInUp anim-delay-4">
          <Link
            href="https://wa.me/6281280041590"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            RESERVASI SEKARANG
          </Link>
          <Link href="/gallery" className="btn btn-outline-white">
            SEE THE VIBES →
          </Link>
        </div>
      </div>

      {/* Address */}
      <div className="hero-address">
        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        </svg>
        <span>Jl. Sei Batang Hari No. 64, Babura Sunggal, Medan</span>
      </div>

      {/* Slider Dots */}
      <div className="hero-slider-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`slider-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
