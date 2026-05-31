import AtmosphericNoise from '../components/AtmosphericNoise';

const FOOTER_LINKS = {
  server: [
    { label: 'How to Join', href: '#' },
    { label: 'Server Rules', href: '#' },
    { label: 'Staff Team', href: '#' },
    { label: 'Ban Appeals', href: '#' },
  ],
  community: [
    { label: 'Discord', href: '#' },
    { label: 'Forums', href: '#' },
    { label: 'Twitch', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
  support: [
    { label: 'FAQ', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Bug Reports', href: '#' },
    { label: 'Suggestions', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer
      id="footer"
      style={{
        position: 'relative',
        minHeight: '400px',
        background: '#000000',
        overflow: 'hidden',
        zIndex: 5,
      }}
    >
      {/* Atmospheric Noise Background */}
      <AtmosphericNoise />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '80px 40px 40px',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 1fr',
            gap: '60px',
            marginBottom: '80px',
          }}
        >
          {/* Logo Column */}
          <div>
            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(48px, 6vw, 80px)',
                fontWeight: 700,
                color: '#ffa526',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                lineHeight: 1,
                marginBottom: '20px',
              }}
            >
              IRRP
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                lineHeight: 1.6,
                color: 'rgba(245,245,245,0.5)',
              }}
            >
              The most immersive FiveM roleplay experience. Where your story becomes legend.
            </p>
          </div>

          {/* Server Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                fontWeight: 600,
                color: '#ffa526',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '24px',
              }}
            >
              Server
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FOOTER_LINKS.server.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'rgba(245,245,245,0.6)',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#ffa526'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245,245,245,0.6)'; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                fontWeight: 600,
                color: '#ffa526',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '24px',
              }}
            >
              Community
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FOOTER_LINKS.community.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'rgba(245,245,245,0.6)',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#ffa526'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245,245,245,0.6)'; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                fontWeight: 600,
                color: '#ffa526',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '24px',
              }}
            >
              Support
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'rgba(245,245,245,0.6)',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#ffa526'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245,245,245,0.6)'; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid #222',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              color: 'rgba(245,245,245,0.4)',
            }}
          >
            © 2025 IRAN ROLE PLAY. All rights reserved. Not affiliated with Rockstar Games.
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                color: 'rgba(245,245,245,0.4)',
              }}
            >
              Powered by
            </span>
            <span
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '14px',
                fontWeight: 700,
                color: '#ffa526',
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}
            >
              FiveM
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
