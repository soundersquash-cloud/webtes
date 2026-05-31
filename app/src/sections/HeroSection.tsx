import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ScrambleText from '../components/ScrambleText';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    // Content entrance
    gsap.fromTo(
      content.querySelectorAll('.hero-animate'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        delay: 0.5,
        ease: 'power3.out',
      }
    );

    // Video parallax on scroll
    const video = videoRef.current;
    if (video) {
      gsap.to(video, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === section) t.kill();
      });
    };
  }, []);

  const handleJoinClick = () => {
    window.open('https://fivem.net', '_blank');
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        }}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Vignette Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85) 100%)',
          zIndex: 2,
        }}
      />

      {/* Bottom Gradient */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          padding: '80px',
          zIndex: 3,
          maxWidth: '800px',
        }}
      >
        <p
          className="hero-animate"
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
          WELCOME TO THE NEXT LEVEL OF ROLEPLAY
        </p>

        <h1
          className="hero-animate"
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: 'clamp(40px, 8vw, 72px)',
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '1px',
            color: '#f5f5f5',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          <ScrambleText text="IRAN / ROLE PLAY" delay={800} />
        </h1>

        <h2
          className="hero-animate"
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: 'clamp(20px, 4vw, 36px)',
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: '0.5px',
            color: '#808080',
            textTransform: 'uppercase',
            marginBottom: '40px',
          }}
        >
          <ScrambleText text="WHERE LEGENDS ARE MADE" delay={1600} />
        </h2>

        <button
          className="hero-animate"
          onClick={handleJoinClick}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            fontWeight: 600,
            color: '#000000',
            background: '#ffa526',
            padding: '16px 40px',
            borderRadius: '4px',
            border: 'none',
            cursor: 'pointer',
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
          JOIN THE SERVER
        </button>
      </div>
    </section>
  );
}

import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
