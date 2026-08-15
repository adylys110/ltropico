import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: "Menu — L'Tropico by Haban",
  description: "Jelajahi menu lengkap L'Tropico — dari main course istimewa, signature cocktail, hingga snack & bites pilihan.",
};

const MENU_DATA = {
  "Main Course": [
    { img: '/assets/food&drink_asset/1.jpg',  name: 'Hidangan Spesial Chef',   desc: 'Sajian premium dari dapur kami yang terinspirasi dari cita rasa nusantara dan internasional.' },
    { img: '/assets/food&drink_asset/4.jpg',  name: 'Sajian Unggulan',         desc: 'Pilihan hidangan terlaris yang selalu menjadi favorit tamu setia L\'Tropico.' },
    { img: '/assets/food&drink_asset/10.jpg', name: 'Grilled Specialty',       desc: 'Hidangan panggang dengan bumbu rempah khas untuk melengkapi momen bersantai Anda.' },
    { img: '/assets/food&drink_asset/11.jpg', name: 'Mie & Rice Bowl',         desc: 'Menu ringan bergaya Asia yang cocok untuk semua selera dan usia.' },
  ],
  "Signature Drinks": [
    { img: '/assets/food&drink_asset/2.jpg', name: 'Tropical Cocktail',   desc: 'Perpaduan buah segar tropis dengan sentuhan segar yang menyegarkan.' },
    { img: '/assets/food&drink_asset/5.jpg', name: 'Mocktail Segar',      desc: 'Pilihan minuman non-alkohol yang penuh warna dan rasa.' },
    { img: '/assets/food&drink_asset/9.jpg', name: 'Fruit Fusion',        desc: 'Kreasi minuman buah terkini dari tim barista L\'Tropico.' },
  ],
  "Snack & Bites": [
    { img: '/assets/food&drink_asset/3.jpg', name: 'Light Bites',    desc: 'Camilan ringan sempurna untuk menemani obrolan santai Anda.' },
    { img: '/assets/food&drink_asset/6.jpg', name: 'Finger Food',    desc: 'Sajian kecil lezat yang mudah dinikmati sambil menikmati live music.' },
    { img: '/assets/food&drink_asset/7.jpg', name: 'Snack Platter',  desc: 'Piring berbagi berisi aneka camilan pilihan untuk dinikmati bersama.' },
    { img: '/assets/food&drink_asset/8.jpg', name: 'Dessert Bites',  desc: 'Penutup yang manis untuk mengakhiri pengalaman bersantap Anda.' },
  ],
};

export default function MenuPage() {
  return (
    <>
      {/* Header */}
      <div className="page-header">
        <div className="container" style={{ paddingTop: '2rem' }}>
          <p className="label" style={{ marginBottom: '0.75rem' }}>Our Menu</p>
          <h1 className="heading-xl" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            Ragam Rasa,<br />Suasana Tropis
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.75 }}>
            Dari hidangan lezat hingga minuman khas, semua diracik untuk melengkapi momen terbaik Anda.
          </p>
        </div>
      </div>

      {/* Menu Sections */}
      {Object.entries(MENU_DATA).map(([category, items]) => (
        <section key={category} style={{ background: category === 'Signature Drinks' ? 'var(--cream-dark)' : 'var(--cream)' }} className="section-py">
          <div className="container">
            <div style={{ marginBottom: '2.5rem' }}>
              <p className="label" style={{ marginBottom: '0.5rem' }}>{category}</p>
              <h2 className="heading-lg" style={{ color: 'var(--forest)' }}>{category}</h2>
              <div className="divider-gold" />
            </div>
            <div className="menu-grid">
              {items.map((item, i) => (
                <div key={i} className="menu-card">
                  <div className="menu-card-img">
                    <Image src={item.img} alt={item.name} width={400} height={240} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="menu-card-body">
                    <p className="menu-card-cat">{category}</p>
                    <h3 className="heading-md" style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                    <p className="body-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-dark section-py" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '580px' }}>
          <h2 className="heading-lg" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            Ingin Menikmati Langsung?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2.5rem' }}>
            Kunjungi kami di Jl. Sei Batang Hari No. 64, Medan atau reservasi meja via WhatsApp.
          </p>
          <Link href="https://wa.me/6281280041590" target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            RESERVASI SEKARANG
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
