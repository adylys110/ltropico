'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/',           label: 'HOME' },
  { href: '/about',      label: 'ABOUT' },
  { href: '/menu',       label: 'MENU' },
  { href: '/live-music', label: 'LIVE MUSIC' },
  { href: '/gallery',    label: 'GALLERY' },
  { href: '/reservasi',  label: 'RESERVASI' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname  = usePathname();
  const isHome    = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    // Run once on mount in case page is already scrolled
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // Always dark if not on home page OR if scrolled past 40px
  const isDark = scrolled || !isHome;

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      <nav
        className="navbar"
        style={{
          background: isDark
            ? 'rgba(10,10,10,0.92)'
            : 'transparent',
          backdropFilter: isDark ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isDark ? 'blur(20px)' : 'none',
          boxShadow: isDark ? '0 1px 20px rgba(0,0,0,0.35)' : 'none',
          padding: isDark ? '0.6rem 0' : '1.2rem 0',
          transition: 'background 0.35s ease, padding 0.35s ease, box-shadow 0.35s ease',
        }}
      >
        <div className="container nav-inner" style={{ alignItems: 'center' }}>
          {/* Logo */}
          <Link href="/" className="nav-logo" aria-label="L'Tropico by Haban Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/L'tropico_logo.svg"
              alt="L'Tropico by Haban"
              style={{
                height: isDark ? '60px' : '80px',
                width: 'auto',
                display: 'block',
                objectFit: 'contain',
                transition: 'height 0.35s ease',
              }}
              loading="eager"
            />
          </Link>

          {/* Desktop Links */}
          <ul className="nav-links">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={pathname === href ? 'active' : ''}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="nav-cta">
            <Link
              href="https://wa.me/6281280041590"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              RESERVE NOW
            </Link>
          </div>

          {/* Hamburger — mobile only */}
          <button
            className={`nav-hamburger ${open ? 'open' : ''}`}
            onClick={() => setOpen(prev => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            type="button"
            style={{
              /* Ensure large enough touch target (48px min) */
              width: '48px',
              height: '48px',
              display: 'none',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0',
              zIndex: 1100,
              position: 'relative',
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {open && (
          <div className="nav-mobile-menu">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <Link
              href="https://wa.me/6281280041590"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              style={{ marginTop: '0.5rem', justifyContent: 'center' }}
              onClick={() => setOpen(false)}
            >
              RESERVE NOW
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
