'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Footer from '@/components/Footer';

const ALL_IMAGES = [
  { src: '/assets/pemandangan/1.jpg',        cat: 'Suasana' },
  { src: '/assets/pemandangan/2.jpg',        cat: 'Suasana' },
  { src: '/assets/pemandangan/3.jpg',        cat: 'Suasana' },
  { src: '/assets/pemandangan/4.jpg',        cat: 'Suasana' },
  { src: '/assets/pemandangan/5.jpg',        cat: 'Live Music' },
  { src: '/assets/pemandangan/6.jpg',        cat: 'Suasana' },
  { src: '/assets/pemandangan/7.jpg',        cat: 'Suasana' },
  { src: '/assets/pemandangan/8.jpg',        cat: 'Live Music' },
  { src: '/assets/food&drink_asset/1.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/2.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/3.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/4.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/5.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/6.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/7.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/8.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/9.jpg',   cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/10.jpg',  cat: 'Food & Drinks' },
  { src: '/assets/food&drink_asset/11.jpg',  cat: 'Food & Drinks' },
];

const CATS = ['Semua', 'Suasana', 'Live Music', 'Food & Drinks'];

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState('Semua');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCat === 'Semua' ? ALL_IMAGES : ALL_IMAGES.filter(i => i.cat === activeCat);

  return (
    <>
      {/* Header */}
      <div className="page-header" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
          <Image src="/assets/pemandangan/7.jpg" alt="" fill style={{ objectFit: 'cover' }} />
        </div>
        <div className="container" style={{ paddingTop: '2rem', position: 'relative', zIndex: 1 }}>
          <p className="label" style={{ marginBottom: '0.75rem' }}>Gallery</p>
          <h1 className="heading-xl" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            Every <em>Moment</em><br />Worth Sharing
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', maxWidth: '480px', margin: '0 auto', lineHeight: 1.75 }}>
            Setiap sudut L'Tropico adalah cerita. Bagikan momen terbaik Anda bersama kami.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <section style={{ background: 'var(--cream)' }} className="section-py">
        <div className="container">
          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            {CATS.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                style={{
                  padding: '0.6rem 1.5rem',
                  borderRadius: '100px',
                  border: '1.5px solid',
                  borderColor: activeCat === cat ? 'var(--gold)' : 'rgba(0,0,0,0.15)',
                  background: activeCat === cat ? 'var(--gold)' : 'transparent',
                  color: activeCat === cat ? 'var(--white)' : 'var(--forest)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style Grid */}
          <div className="masonry-grid">
            {filtered.map((img, i) => (
              <div
                key={i}
                onClick={() => setLightbox(img.src)}
                style={{
                  position: 'relative',
                  marginBottom: '1rem',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  breakInside: 'avoid',
                }}
              >
                <Image
                  src={img.src}
                  alt={`Gallery ${i + 1}`}
                  width={600}
                  height={400}
                  style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.3s ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0)'}
                >
                </div>
              </div>
            ))}
          </div>

          {/* Instagram CTA */}
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <p className="body-lg" style={{ marginBottom: '1.5rem' }}>
              Lebih banyak konten di Instagram kami
            </p>
            <Link
              href="https://instagram.com/ltropico.idn"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              @ltropico.idn →
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '2rem',
            cursor: 'zoom-out',
          }}
        >
          <div style={{ position: 'relative', maxWidth: '900px', width: '100%', maxHeight: '85vh' }}>
            <Image
              src={lightbox}
              alt="Gallery fullscreen"
              width={900}
              height={600}
              style={{ width: '100%', height: 'auto', borderRadius: '12px', maxHeight: '85vh', objectFit: 'contain' }}
            />
          </div>
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute', top: '2rem', right: '2rem',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white', width: '44px', height: '44px',
              borderRadius: '50%', fontSize: '1.25rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>
      )}

      <Footer />
    </>
  );
}
