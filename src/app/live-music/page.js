import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: "Live Music — L'Tropico by Haban",
  description: "Nikmati live music setiap Rabu, Kamis, Sabtu & Minggu di L'Tropico by Haban, Medan.",
};

const SCHEDULE = [
  { day: 'Senin',  label: 'MON', music: false },
  { day: 'Selasa', label: 'TUE', music: false },
  { day: 'Rabu',   label: 'WED', music: true  },
  { day: 'Kamis',  label: 'THU', music: true  },
  { day: 'Jumat',  label: 'FRI', music: false },
  { day: 'Sabtu',  label: 'SAT', music: true  },
  { day: 'Minggu', label: 'SUN', music: true  },
];

export default function LiveMusicPage() {
  return (
    <>
      {/* Hero */}
      <div style={{ position: 'relative', minHeight: '60vh', display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src="/assets/pemandangan/8.jpg" alt="Live Music at L'Tropico" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} priority />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.5) 100%)' }} />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '140px', paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <p className="label" style={{ color: 'var(--sand)', marginBottom: '0.75rem' }}>Live Music</p>
          <h1 className="heading-hero" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            Live Music<br />Setiap Hari
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 'clamp(1rem, 2vw, 1.15rem)', maxWidth: '480px', lineHeight: 1.75 }}>
            Nikmati alunan musik terbaik dari talenta lokal Medan setiap hari mulai pukul 15:00 — 22:00 WIB.
          </p>
        </div>
      </div>

      {/* Schedule Grid */}
      <section style={{ background: 'var(--cream)', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="label" style={{ marginBottom: '0.75rem' }}>Jadwal Live Music</p>
            <h2 className="heading-lg" style={{ color: 'var(--forest)' }}>Kapan Live Music Berlangsung?</h2>
            <div className="divider-gold" style={{ margin: '1rem auto 0' }} />
          </div>

          <div className="schedule-grid">
            {SCHEDULE.map((s, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '1.25rem 0.5rem',
                  borderRadius: '12px',
                  background: s.music ? 'var(--forest)' : 'var(--white)',
                  border: `1.5px solid ${s.music ? 'var(--forest)' : 'rgba(0,0,0,0.08)'}`,
                  transition: 'transform 0.25s ease',
                }}
              >
                <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: s.music ? 'var(--sand)' : 'rgba(0,0,0,0.4)', marginBottom: '0.5rem' }}>
                  {s.label}
                </span>
                <span style={{ fontFamily: 'var(--font-playfair)', fontSize: '1rem', fontWeight: 600, color: s.music ? 'var(--white)' : 'rgba(0,0,0,0.3)' }}>
                  {s.day.slice(0, 3)}
                </span>
                {s.music && (
                  <div style={{ marginTop: '0.75rem', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold)', animation: 'pulse 2s infinite' }} />
                )}
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--forest-light)', fontSize: '0.875rem' }}>
            🎵 Live music setiap <strong>Rabu · Kamis · Sabtu · Minggu</strong> pukul 15:00 — 22:00 WIB
          </p>
        </div>
      </section>

      {/* Photo Grid */}
      <section style={{ background: 'var(--cream-dark)' }} className="section-py">
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <p className="label" style={{ marginBottom: '0.5rem' }}>Suasana</p>
            <h2 className="heading-lg" style={{ color: 'var(--forest)' }}>Rasakan Atmosfernya</h2>
          </div>
          <div className="gallery-grid">
            {[
              '/assets/pemandangan/5.jpg',
              '/assets/pemandangan/7.jpg',
              '/assets/pemandangan/1.jpg',
              '/assets/pemandangan/3.jpg',
              '/assets/pemandangan/4.jpg',
              '/assets/pemandangan/6.jpg',
            ].map((src, i) => (
              <div key={i} className="gallery-item">
                <Image src={src} alt={`Live Music Vibe ${i}`} fill style={{ objectFit: 'cover' }} />
                <div className="gallery-overlay" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark section-py" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '560px' }}>
          <h2 className="heading-lg" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            Reservasi Sebelum<br />Penuh!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', marginBottom: '2.5rem', lineHeight: 1.75 }}>
            Meja terbatas di hari live music. Hubungi kami untuk memastikan tempat Anda.
          </p>
          <Link href="https://wa.me/6281280041590" target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            RESERVASI VIA WHATSAPP
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
