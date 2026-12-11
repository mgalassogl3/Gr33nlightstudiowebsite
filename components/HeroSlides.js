'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';

// Full-screen rotating slides across the studio's work. Crossfades every few
// seconds; holds on the first slide for people who prefer reduced motion.
export default function HeroSlides({ slides, interval = 6000, children }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [slides.length, interval]);

  const current = slides[i];

  return (
    <section className="hero heroSlides" aria-roledescription="carousel">
      {slides.map((s, n) => (
        <img
          key={s.image}
          src={s.image}
          alt=""
          className={`heroMedia heroSlide ${n === i ? 'isActive' : ''}`}
          style={{ '--pos': s.position || 'center', '--pos-m': s.mobilePosition || s.position || 'center' }}
          loading={n === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="container">
        {children}
        <div className="heroMeta">
          <Link href={current.href} className="slideNow" aria-live="polite">
            <span className="muted">{current.kind}</span>
            <span className="serif slideTitle">{current.title}</span>
            <Icon name="arrow" size={16} />
          </Link>
          <div className="slideDots" role="tablist" aria-label="Choose a project">
            {slides.map((s, n) => (
              <button
                key={s.image}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={s.title}
                className={n === i ? 'isActive' : ''}
                onClick={() => setI(n)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
