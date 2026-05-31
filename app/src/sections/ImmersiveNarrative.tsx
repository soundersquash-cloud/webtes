import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import UnscrollImageReveal from '../components/UnscrollImageReveal';

gsap.registerPlugin(ScrollTrigger);

export default function ImmersiveNarrative() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    const textEl = textRef.current;
    if (!wrapper || !sticky || !textEl) return;

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top top',
      end: 'bottom bottom',
      pin: sticky,
      scrub: 0.5,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;

        // Text opacity based on progress
        const progress = self.progress;
        let textOpacity = 0;
        if (progress > 0.35 && progress < 0.65) {
          textOpacity = 1;
        } else if (progress >= 0.25 && progress <= 0.35) {
          textOpacity = (progress - 0.25) / 0.1;
        } else if (progress >= 0.65 && progress <= 0.75) {
          textOpacity = 1 - (progress - 0.65) / 0.1;
        }
        textEl.style.opacity = String(textOpacity);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      id="immersive"
      style={{
        height: '400vh',
        position: 'relative',
        background: '#000000',
      }}
    >
      <div
        ref={stickyRef}
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
        }}
      >
        <UnscrollImageReveal scrollProgressRef={scrollProgressRef} />

        {/* Text Overlay */}
        <div
          ref={textRef}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            opacity: 0,
            pointerEvents: 'none',
            padding: '40px',
          }}
        >
          <div
            style={{
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(8px)',
              padding: '60px 80px',
              maxWidth: '700px',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                fontWeight: 600,
                color: '#ffa526',
                textTransform: 'uppercase',
                letterSpacing: '3px',
                marginBottom: '20px',
              }}
            >
              EXPERIENCE LOS SANTOS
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
                marginBottom: '24px',
              }}
            >
              LIVE THE CITY
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '16px',
                lineHeight: 1.6,
                color: 'rgba(245,245,245,0.8)',
                maxWidth: '500px',
                margin: '0 auto',
              }}
            >
              From the sun-scorched docks to the neon-drenched nightlife, every corner of Los Santos has been reimagined for maximum immersion. Your story starts here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
