import HeroSlider from '@/components/HeroSlider';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: "L'Tropico by Haban — Beach Club di Tengah Kota Medan",
};

export default function HomePage() {
  return (
    <>
      {/* ====================================================
          HERO SLIDER
      ==================================================== */}
      <HeroSlider />

      {/* ====================================================
          FEATURES STRIP  — Kenapa L'Tropico?
      ==================================================== */}
      <section style={{ background: 'var(--cream-dark)', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="label" style={{ marginBottom: '0.75rem' }}>Kenapa L'Tropico?</p>
            <h2 className="heading-lg" style={{ color: 'var(--forest)' }}>Pengalaman yang Tak Terlupakan</h2>
          </div>
          <div className="features-grid">
            {[
              {
                icon: '/assets/pohon-pantai.svg',
                title: 'Beach Club Vibes',
                desc: 'Sensasi pantai tropis dengan pasir putih di tengah kota Medan yang penuh energi.',
              },
              {
                icon: '/assets/music-icon.svg',
                title: 'Live Music',
                desc: 'Hiburan live music dari talenta terbaik lokal setiap Rabu, Kamis, Sabtu & Minggu.',
              },
              {
                icon: '/assets/food&drink-icon.svg',
                title: 'Food & Drinks',
                desc: 'Menu beragam dari main course lezat hingga signature cocktail dan mocktail segar.',
              },
              {
                icon: '/assets/icontext-tempatnongkrongluas.svg',
                title: 'Tempat Luas',
                desc: 'Area indoor & outdoor yang luas, nyaman untuk semua suasana dan kesempatan.',
              },
            ].map((f, i) => (
              <div key={i} className="feature-item">
                <div className="feature-icon">
                  <Image src={f.icon} alt={f.title} width={32} height={32} />
                </div>
                <h3 className="heading-md" style={{ fontSize: '1.15rem', marginTop: '0.5rem' }}>{f.title}</h3>
                <p className="body-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          ABOUT SPLIT
      ==================================================== */}
      <section style={{ background: 'var(--cream)', padding: 0, overflow: 'hidden' }}>
        <div className="about-split">
          <div style={{ position: 'relative', minHeight: '400px' }}>
            <Image
              src="/assets/pemandangan/2.jpg"
              alt="L'Tropico Ambiance"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: 'clamp(2.5rem, 5vw, 5rem) clamp(2rem, 5vw, 5rem)'
          }}>
            <p className="label" style={{ marginBottom: '0.75rem' }}>About Us</p>
            <h2 className="heading-lg" style={{ color: 'var(--forest)', marginBottom: '1.25rem' }}>
              Lebih dari Sekadar<br />Cafe &amp; Lounge
            </h2>
            <div className="divider-gold" />
            <p className="body-lg" style={{ marginBottom: '2rem' }}>
              L'Tropico by Haban hadir sejak 2022 untuk memberikan pengalaman beach club tropis yang unik, nyaman, dan berkesan. Kami hadir di jantung kota Medan dengan nuansa pantai yang autentik.
            </p>
            <Link href="/about" className="btn btn-outline-dark" style={{ width: 'fit-content' }}>
              TENTANG KAMI →
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================
          MENU PREVIEW
      ==================================================== */}
      <section style={{ background: 'var(--cream-dark)' }} className="section-py">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p className="label" style={{ marginBottom: '0.75rem' }}>Our Menu</p>
              <h2 className="heading-lg" style={{ color: 'var(--forest)' }}>
                Ragam Rasa,<br />Suasana Tropis
              </h2>
            </div>
            <Link href="/menu" className="btn btn-gold">LIHAT SEMUA MENU →</Link>
          </div>

          <div className="menu-grid">
            {[
              { img: '/assets/food&drink_asset/1.jpg', cat: 'Main Course',     title: 'Hidangan Spesial Chef' },
              { img: '/assets/food&drink_asset/2.jpg', cat: 'Signature Drink', title: 'Tropical Cocktail' },
              { img: '/assets/food&drink_asset/3.jpg', cat: 'Snack & Bites',   title: 'Light Bites' },
              { img: '/assets/food&drink_asset/4.jpg', cat: 'Main Course',     title: 'Sajian Unggulan' },
              { img: '/assets/food&drink_asset/5.jpg', cat: 'Signature Drink', title: 'Mocktail Segar' },
              { img: '/assets/food&drink_asset/6.jpg', cat: 'Snack & Bites',   title: 'Finger Food' },
            ].map((item, i) => (
              <div key={i} className="menu-card">
                <div className="menu-card-img">
                  <Image src={item.img} alt={item.title} width={400} height={240} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="menu-card-body">
                  <p className="menu-card-cat">{item.cat}</p>
                  <h3 className="heading-md" style={{ fontSize: '1.05rem' }}>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          LIVE MUSIC BANNER
      ==================================================== */}
      <section style={{ position: 'relative', overflow: 'hidden', minHeight: '480px', display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src="/assets/pemandangan/5.jpg" alt="Live Music" fill style={{ objectFit: 'cover', objectPosition: 'center' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)' }} />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 4vw, 3rem)' }}>
          <p className="label" style={{ color: 'var(--sand)', marginBottom: '0.75rem' }}>Live Music</p>
          <h2 className="heading-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem', maxWidth: '520px' }}>
            Live Music<br />Setiap Hari
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', maxWidth: '400px', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Nikmati alunan musik terbaik dari talenta lokal setiap hari mulai pukul 15:00 — 22:00 WIB.
          </p>
          <Link href="/live-music" className="btn btn-gold">LIHAT JADWAL →</Link>
        </div>
      </section>

      {/* ====================================================
          GALLERY PREVIEW
      ==================================================== */}
      <section style={{ background: 'var(--cream)' }} className="section-py">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p className="label" style={{ marginBottom: '0.75rem' }}>Gallery</p>
              <h2 className="heading-lg" style={{ color: 'var(--forest)' }}>
                Every <em style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic', fontWeight: 400 }}>Moment</em><br />
                Worth Sharing
              </h2>
            </div>
            <Link href="/gallery" className="btn btn-outline-dark">LIHAT GALERI →</Link>
          </div>

          <div className="gallery-grid">
            {[
              '/assets/pemandangan/1.jpg',
              '/assets/pemandangan/3.jpg',
              '/assets/pemandangan/4.jpg',
              '/assets/food&drink_asset/7.jpg',
              '/assets/pemandangan/6.jpg',
              '/assets/food&drink_asset/8.jpg',
            ].map((src, i) => (
              <div key={i} className="gallery-item">
                <Image src={src} alt={`Gallery ${i + 1}`} fill style={{ objectFit: 'cover' }} />
                <div className="gallery-overlay" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          CTA RESERVATION
      ==================================================== */}
      <section className="section-dark section-py">
        <div className="container" style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
          <p className="label" style={{ marginBottom: '0.75rem' }}>Reservasi</p>
          <h2 className="heading-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            Amankan Meja Terbaikmu
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2.5rem' }}>
            Reservasi mudah melalui WhatsApp. Kami siap menyambut Anda dengan hangat dan penuh kesenangan.
          </p>
          <Link
            href="https://wa.me/6281280041590"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
            style={{ fontSize: '0.8rem' }}
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            RESERVASI VIA WHATSAPP
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
