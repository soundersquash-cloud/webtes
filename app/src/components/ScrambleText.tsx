import { useEffect, useRef, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delay?: number;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';

export default function ScrambleText({ text, className = '', delay = 0 }: ScrambleTextProps) {
  const [display, setDisplay] = useState('');
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;

    const placeholder = '\u00A0'.repeat(text.length);
    setDisplay(placeholder);

    const timeout = setTimeout(() => {
      hasAnimated.current = true;
      const duration = 1200;
      const startTime = performance.now();

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const revealDelay = 0.2;

        let result = '';
        for (let i = 0; i < text.length; i++) {
          const charProgress = (progress - revealDelay * (i / text.length)) / (1 - revealDelay);
          if (charProgress >= 1) {
            result += text[i];
          } else if (charProgress > 0) {
            result += CHARS[Math.floor(Math.random() * CHARS.length)];
          } else {
            result += '\u00A0';
          }
        }

        setDisplay(result);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplay(text);
        }
      };

      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span className={`scramble-text ${className}`}>
      {display || '\u00A0'.repeat(text.length)}
    </span>
  );
}
