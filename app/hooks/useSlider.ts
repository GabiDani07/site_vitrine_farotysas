"use client";
import { useEffect } from 'react';

export function useSlider() {
  useEffect(() => {
    const track = document.getElementById('sliderTrack');
    const dotsWrap = document.getElementById('sliderDots');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slider = document.getElementById('solSlider');
    if (!track || !dotsWrap || !prevBtn || !nextBtn || !slider) return;

    const cards = Array.from(track.querySelectorAll('.sol-card'));
    let current = 0;
    let autoplay: ReturnType<typeof setInterval>;
    const AUTOPLAY_MS = 5000;

    dotsWrap.innerHTML = '';
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot';
      dot.setAttribute('aria-label', 'Aller à la solution ' + (i + 1));
      dot.addEventListener('click', () => goTo(i, true));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.querySelectorAll('.dot'));

    function render() {
      cards.forEach((card, i) => card.classList.toggle('active', i === current));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    }

    function goTo(index: number, userAction?: boolean) {
      current = (index + cards.length) % cards.length;
      render();
      if (userAction) restartAutoplay();
    }

    function next() { goTo(current + 1); }

    function restartAutoplay() {
      clearInterval(autoplay);
      autoplay = setInterval(next, AUTOPLAY_MS);
    }

    prevBtn.addEventListener('click', () => goTo(current - 1, true));
    nextBtn.addEventListener('click', () => goTo(current + 1, true));
    slider.addEventListener('mouseenter', () => clearInterval(autoplay));
    slider.addEventListener('mouseleave', restartAutoplay);

    render();
    restartAutoplay();

    return () => {
      clearInterval(autoplay);
    };
  }, []);
}
