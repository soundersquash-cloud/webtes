import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TextHelix from '../components/TextHelix';

gsap.registerPlugin(ScrollTrigger);

const RANKS = [
  { name: 'BRONZE', hours: '0-50', perks: 'Basic job access, starter apartment, standard vehicles' },
  { name: 'SILVER', hours: '50-200', perks: 'Business ownership, luxury apartments, custom plate, VIP lounge' },
  { name: 'GOLD', hours: '200-500', perks: 'Heist leadership, mansion access, exclusive vehicles, priority queue' },
  { name: 'PLATINUM', hours: '500+', perks: 'Organization founder, custom island, dev chat access, permanent legacy tag' },
];

export default function RankingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const table = tableRef.current;
    if (!section || !table) return;

    gsap.fromTo(
      table,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 50%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ranks"
      style={{
        background: '#000000',
        padding: '120px 40px',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 600,
              color: '#ffa526',
              textTransform: 'uppercase',
              letterSpacing: '3px',
              marginBottom: '16px',
            }}
          >
            CLIMB THE LADDER
          </p>
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '0.5px',
              color: '#f5f5f5',
              textTransform: 'uppercase',
            }}
          >
            THE HIERARCHY
          </h2>
        </div>

        {/* 3D Text Helix */}
        <div style={{ marginBottom: '80px' }}>
          <TextHelix />
        </div>

        {/* Rank Table */}
        <div ref={tableRef}>
          <div
            style={{
              border: '1px solid #333',
              borderRadius: '4px',
              overflow: 'hidden',
            }}
          >
            {/* Table Header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 2fr',
                background: '#111',
                padding: '16px 24px',
                borderBottom: '1px solid #333',
              }}
            >
              {['RANK', 'PLAYTIME', 'PERKS'].map((h) => (
                <span
                  key={h}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#808080',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                  }}
                >
                  {h}
                </span>
              ))}
            </div>

            {/* Table Rows */}
            {RANKS.map((rank, i) => (
              <div
                key={rank.name}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 2fr',
                  padding: '20px 24px',
                  borderBottom: i < RANKS.length - 1 ? '1px solid #222' : 'none',
                  background: i % 2 === 0 ? 'rgba(255,165,38,0.02)' : 'transparent',
                  transition: 'background 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,165,38,0.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = i % 2 === 0 ? 'rgba(255,165,38,0.02)' : 'transparent';
                }}
              >
                <span
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#ffa526',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}
                >
                  {rank.name}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: 'rgba(245,245,245,0.7)',
                  }}
                >
                  {rank.hours} hours
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    lineHeight: 1.5,
                    color: 'rgba(245,245,245,0.6)',
                  }}
                >
                  {rank.perks}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
