import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: "About — L'Tropico by Haban",
  description: "Kenali lebih dekat L'Tropico by Haban, beach club tropis pertama di tengah kota Medan sejak 2022.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="container" style={{ paddingTop: '2rem' }}>
          <p className="label" style={{ marginBottom: '0.75rem' }}>About Us</p>
          <h1 className="heading-xl" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            Lebih dari Sekadar<br />Cafe &amp; Lounge
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.75 }}>
            Kami hadir untuk memberikan pengalaman beach club tropis yang unik di jantung kota Medan.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section style={{ background: 'var(--cream)' }} className="section-py">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <p className="label" style={{ marginBottom: '0.75rem' }}>Cerita Kami</p>
              <h2 className="heading-lg" style={{ color: 'var(--forest)', marginBottom: '1.25rem' }}>
                Dibuka 2022,<br />Hits Hingga Kini
              </h2>
              <div className="divider-gold" />
              <p className="body-lg" style={{ marginBottom: '1.5rem' }}>
                L'Tropico by Haban lahir dari visi sederhana: menghadirkan pengalaman beach club bertaraf internasional tanpa harus pergi ke pinggir laut. Dengan konsep unik "pasir putih di tengah kota", kami berhasil menjadi salah satu destinasi nongkrong paling hits di Medan sejak pertama kali dibuka.
              </p>
              <p className="body-lg" style={{ marginBottom: '1.5rem' }}>
                Sejak 2022 hingga pertengahan 2026 ini, pelanggan kami terus tumbuh dan setia karena kami selalu menghadirkan pengalaman yang konsisten: live music berkualitas, suasana yang autentik, dan menu yang selalu diperbarui.
              </p>
              <p className="body-lg">
                Berlokasi di Jl. Sei Batang Hari No. 64, kami menyambut Anda setiap hari mulai pukul 15:00 hingga 22:00 WIB.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                '/assets/pemandangan/1.jpg',
                '/assets/pemandangan/3.jpg',
                '/assets/pemandangan/4.jpg',
                '/assets/pemandangan/2.jpg',
              ].map((src, i) => (
                <div key={i} className="card-hover" style={{ height: '200px', position: 'relative' }}>
                  <Image src={src} alt={`About L'Tropico ${i + 1}`} fill style={{ objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--forest)', color: 'var(--white)', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {[
              { num: '2022', label: 'Tahun Berdiri' },
              { num: '4+',  label: 'Tahun Beroperasi' },
              { num: '7 hr', label: 'Buka Per Minggu' },
              { num: '15K+',label: 'Pelanggan Puas' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '1rem' }}>
                <p style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 500, color: 'var(--sand)', lineHeight: 1 }}>{s.num}</p>
                <p style={{ marginTop: '0.75rem', color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width photo strip */}
      <section className="photo-strip" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: '380px' }}>
        {[
          '/assets/pemandangan/6.jpg',
          '/assets/pemandangan/7.jpg',
          '/assets/pemandangan/8.jpg',
          '/assets/pemandangan/5.jpg',
        ].map((src, i) => (
          <div key={i} style={{ position: 'relative', overflow: 'hidden' }}>
            <Image src={src} alt={`Suasana ${i}`} fill style={{ objectFit: 'cover', transition: 'transform 0.7s ease' }} />
          </div>
        ))}
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--cream-dark)', padding: 'clamp(3rem, 6vw, 5rem) 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '540px' }}>
          <h2 className="heading-lg" style={{ color: 'var(--forest)', marginBottom: '1.25rem' }}>
            Siap Merasakan<br />Pengalamannya?
          </h2>
          <p className="body-lg" style={{ marginBottom: '2.5rem' }}>
            Kunjungi kami atau lakukan reservasi meja sekarang melalui WhatsApp.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="https://wa.me/6281280041590" target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              RESERVASI SEKARANG
            </Link>
            <Link href="/gallery" className="btn btn-outline-dark">
              LIHAT GALLERY
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
