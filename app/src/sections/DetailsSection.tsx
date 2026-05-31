import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DETAILS = [
  {
    image: '/feature-cars.jpg',
    title: 'PRECISION-TUNED MACHINES',
    body: 'Our vehicle system features over 500 hand-selected cars, each with unique handling profiles, realistic engine physics, and deep customization. From drag racing on the airstrip to precision drifting through Vinewood Hills, every drive feels distinct.',
    link: '#',
  },
  {
    image: '/feature-weapons.jpg',
    title: 'TACTICAL COMBAT SYSTEM',
    body: 'Experience ballistics that matter. Our weapon system features realistic recoil patterns, ammo scarcity, and a full crafting economy. Weapons arent just tools — theyre investments in your survival on the streets.',
    link: '#',
  },
  {
    image: '/feature-homes.jpg',
    title: 'PROPERTY EMPIRE',
    body: 'Build your legacy brick by brick. Purchase apartments, warehouses, and mansions across Los Santos. Every property is fully customizable with furniture, security systems, and storage for your assets. Your home is your fortress.',
    link: '#',
  },
];

export default function DetailsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rows = rowsRef.current.filter(Boolean);

    rows.forEach((row) => {
      const image = row.querySelector('.detail-image');
      const text = row.querySelector('.detail-text');

      if (image) {
        gsap.fromTo(
          image,
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (text) {
        gsap.fromTo(
          text,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (rows.includes(t.vars.trigger as HTMLDivElement)) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#050505',
        padding: '120px 40px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '100px' }}>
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
            DEEPER INTO THE WORLD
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
            SERVER FEATURES
          </h2>
        </div>

        {/* Detail Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '120px' }}>
          {DETAILS.map((detail, i) => (
            <div
              key={detail.title}
              ref={(el) => { if (el) rowsRef.current[i] = el; }}
              style={{
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr',
                gap: '60px',
                alignItems: 'center',
              }}
            >
              {i % 2 !== 0 && (
                <div className="detail-text" style={{ order: 1 }}>
                  <TextContent detail={detail} />
                </div>
              )}

              <div
                className="detail-image"
                style={{
                  order: i % 2 === 0 ? 1 : 2,
                  overflow: 'hidden',
                  borderRadius: '4px',
                }}
              >
                <img
                  src={detail.image}
                  alt={detail.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    transition: 'transform 0.6s ease-out',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.03)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              </div>

              {i % 2 === 0 && (
                <div className="detail-text" style={{ order: 2 }}>
                  <TextContent detail={detail} />
                </div>
              )}

              {i % 2 !== 0 && (
                <div className="detail-image" style={{ order: 2, display: 'none' }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TextContent({ detail }: { detail: typeof DETAILS[0] }) {
  return (
    <div>
      <h3
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: 'clamp(24px, 3vw, 28px)',
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: '0.5px',
          color: '#f5f5f5',
          textTransform: 'uppercase',
          marginBottom: '20px',
        }}
      >
        {detail.title}
      </h3>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '16px',
          lineHeight: 1.6,
          color: 'rgba(245,245,245,0.7)',
          marginBottom: '24px',
        }}
      >
        {detail.body}
      </p>
      <a
        href={detail.link}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '13px',
          fontWeight: 600,
          color: '#f5f5f5',
          textDecoration: 'none',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = '#ffa526';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = '#f5f5f5';
        }}
      >
        LEARN MORE →
      </a>
    </div>
  );
}
