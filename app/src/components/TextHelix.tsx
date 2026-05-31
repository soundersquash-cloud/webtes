import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const RING_TEXTS = ['RANK UP', 'GRIND HARD', 'EARN RESPECT'];
const ENTRIES_PER_RING = 30;

function Ring({ text, ringIndex }: { text: string; ringIndex: number }) {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const entries = ring.querySelectorAll<HTMLDivElement>('.helix-entry');
    const angleStep = 360 / ENTRIES_PER_RING;

    entries.forEach((entry, i) => {
      gsap.set(entry, {
        rotationY: i * angleStep,
        transformOrigin: '50% 50% -500px',
        z: 500,
      });
      const content = entry.querySelector<HTMLDivElement>('.helix-entry-content');
      if (content) {
        gsap.set(content, { rotationY: 90 });
      }
    });

    const speeds = [2.5, -1.5, 0.5];
    const tween = gsap.to(ring, {
      rotationY: `+=${speeds[ringIndex]}`,
      duration: 1,
      repeat: -1,
      ease: 'none',
    });

    return () => {
      tween.kill();
    };
  }, [ringIndex]);

  return (
    <div
      ref={ringRef}
      className="helix-ring"
      style={{
        position: 'absolute',
        inset: 0,
        transformStyle: 'preserve-3d',
      }}
    >
      {Array.from({ length: ENTRIES_PER_RING }).map((_, i) => (
        <div
          key={i}
          className="helix-entry"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
        >
          <div
            className="helix-entry-content"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(12px, 1.5vw, 18px)',
              color: '#ffa526',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              whiteSpace: 'nowrap',
              opacity: 0.7,
            }}
          >
            {text}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TextHelix() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
      <div
        className="helix-wrapper"
        style={{
          perspective: '1000px',
          width: 'min(60vw, 60vh)',
          aspectRatio: '1/1',
          position: 'relative',
          margin: '0 auto',
        }}
      >
        {RING_TEXTS.map((text, i) => (
          <Ring key={i} text={text} ringIndex={i} />
        ))}
      </div>
      {/* Reflection */}
      <div
        style={{
          perspective: '1000px',
          width: 'min(60vw, 60vh)',
          aspectRatio: '1/1',
          position: 'relative',
          margin: '0 auto',
          transform: 'scaleY(-1)',
          maskImage: 'linear-gradient(to bottom, transparent, black)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black)',
          opacity: 0.3,
          pointerEvents: 'none',
        }}
      >
        {RING_TEXTS.map((text, i) => (
          <div
            key={`ref-${i}`}
            style={{
              position: 'absolute',
              inset: 0,
              transformStyle: 'preserve-3d',
            }}
          >
            {Array.from({ length: ENTRIES_PER_RING }).map((_, j) => (
              <div
                key={j}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `rotateY(${j * (360 / ENTRIES_PER_RING)}deg) translateZ(500px)`,
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    fontSize: 'clamp(12px, 1.5vw, 18px)',
                    color: '#ffa526',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    whiteSpace: 'nowrap',
                    opacity: 0.7,
                    transform: 'rotateY(90deg)',
                  }}
                >
                  {text}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
