"use client";
import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button id="backTop" className={show ? 'show' : ''} onClick={scrollToTop} aria-label="Retour en haut">
      <svg><use href="#ic-up" /></svg>
    </button>
  );
}
