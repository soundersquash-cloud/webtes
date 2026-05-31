import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How to Start', href: '#immersive' },
  { label: 'Ranks', href: '#ranks' },
  { label: 'Rules', href: '#footer' },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Entrance animation
    const nav = navRef.current;
    if (nav) {
      gsap.fromTo(
        nav,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' }
      );
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '80px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        background: scrolled ? 'rgba(0,0,0,0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'background 0.3s ease, backdrop-filter 0.3s ease',
        borderBottom: scrolled ? '1px solid #333' : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: '24px',
          fontWeight: 700,
          color: '#ffa526',
          textDecoration: 'none',
          textTransform: 'uppercase',
          letterSpacing: '1px',
        }}
      >
        IRRP
      </a>

      {/* Links */}
      <div
        style={{
          display: 'flex',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="nav-link"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 600,
              color: '#f5f5f5',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              position: 'relative',
              paddingBottom: '4px',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              const underline = el.querySelector('.nav-underline') as HTMLElement;
              if (underline) underline.style.width = '100%';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              const underline = el.querySelector('.nav-underline') as HTMLElement;
              if (underline) underline.style.width = '0%';
            }}
          >
            {link.label}
            <span
              className="nav-underline"
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                height: '1px',
                width: '0%',
                background: '#ffa526',
                transition: 'width 0.3s ease-out',
              }}
            />
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="https://fivem.net"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '14px',
          fontWeight: 600,
          color: '#000000',
          background: '#ffa526',
          padding: '10px 24px',
          borderRadius: '4px',
          textDecoration: 'none',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          transition: 'transform 0.3s ease-out, box-shadow 0.3s ease-out',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = '0 0 20px rgba(255,165,38,0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        Join FiveM
      </a>
    </nav>
  );
}
