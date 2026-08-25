"use client";
import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    try {
      const revealElements = document.querySelectorAll('.reveal, .t-item, .staff-item');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealElements.forEach(el => obs.observe(el));

      const teamCards = document.querySelectorAll('.team-card');
      if (teamCards.length) {
        let teamStarted = false;
        const teamObs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !teamStarted) {
              teamStarted = true;
              teamCards.forEach((card, i) => {
                setTimeout(() => card.classList.add('visible'), i * 400);
              });
              teamObs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.25 });
        teamObs.observe(teamCards[0]);
      }

      const counters = document.querySelectorAll('.num[data-count]');
      const counterObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCount(entry.target as HTMLElement);
            counterObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(c => counterObs.observe(c));

      const btns = document.querySelectorAll('.btn');
      btns.forEach(btn => {
        btn.addEventListener('click', function (e) {
          const rect = (btn as HTMLElement).getBoundingClientRect();
          const circle = document.createElement('span');
          const size = Math.max(rect.width, rect.height);
          circle.className = 'ripple';
          circle.style.width = circle.style.height = size + 'px';
          circle.style.left = ((e as MouseEvent).clientX - rect.left - size / 2) + 'px';
          circle.style.top = ((e as MouseEvent).clientY - rect.top - size / 2) + 'px';
          btn.appendChild(circle);
          setTimeout(() => circle.remove(), 650);
        });
      });

      const rings = document.querySelectorAll('.skill-ring');
      const circumference = 2 * Math.PI * 26;
      const skillObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const srings = entry.target.querySelectorAll('.skill-ring');
            srings.forEach((ring, i) => {
              const pct = parseInt((ring as HTMLElement).dataset.pct || '80');
              const offset = circumference * (1 - pct / 100);
              const fill = ring.querySelector('.ring-fill') as HTMLElement;
              if (fill) {
                setTimeout(() => {
                  fill.style.setProperty('--ring-offset', String(offset));
                }, i * 150);
              }
            });
            skillObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      teamCards.forEach(c => skillObs.observe(c));

      const valueEl = document.querySelector('.ring-value');
      let ringInterval: ReturnType<typeof setInterval> | null = null;
      if (valueEl) {
        let cycle = 1;
        const total = 6;
        const CYCLE_MS = 12000;
        valueEl.textContent = '01 / 06';
        ringInterval = setInterval(() => {
          cycle = cycle >= total ? 1 : cycle + 1;
          valueEl.textContent = String(cycle).padStart(2, '0') + ' / 06';
        }, CYCLE_MS);
      }

      const ecoNodes = document.querySelectorAll('.eco-node');
      const tooltip = document.getElementById('ecoTooltip');
      if (ecoNodes.length && tooltip) {
        const defaultText = tooltip.textContent || '';
        ecoNodes.forEach(node => {
          node.addEventListener('mouseenter', () => {
            tooltip.textContent = (node as HTMLElement).dataset.label || '';
            tooltip.style.color = 'var(--navy)';
          });
          node.addEventListener('mouseleave', () => {
            tooltip.textContent = defaultText;
            tooltip.style.color = '';
          });
        });
      }

      return () => {
        obs.disconnect();
        counterObs.disconnect();
        skillObs.disconnect();
        if (ringInterval) clearInterval(ringInterval);
      };
    } catch {
      // fallback: make all .reveal elements visible
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }
  }, []);
}

function animateCount(el: HTMLElement) {
  const target = parseInt(el.dataset.count || '0', 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const start = performance.now();
  function tick(now: number) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString('fr-FR') + suffix;
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString('fr-FR') + suffix;
  }
  requestAnimationFrame(tick);
}
