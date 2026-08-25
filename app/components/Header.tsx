"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import { TRANSLATIONS } from '@/app/lib/translations';

const NAV_ITEMS = [
  { href: '/', key: 'nav_accueil', page: 'index' },
  { href: '/histoire', key: 'nav_histoire', page: 'histoire' },
  { href: '/solutions', key: 'nav_solutions', page: 'solutions' },
  { href: '/ecosysteme', key: 'nav_ecosysteme', page: 'ecosysteme' },
  { href: '/impact', key: 'nav_impact', page: 'impact' },
  { href: '/equipe', key: 'nav_equipe', page: 'equipe' },
  { href: '/contact', key: 'nav_contact', page: 'contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState('fr');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('faroty-theme') || 'light';
    const savedLang = localStorage.getItem('faroty-lang') || 'fr';
    setTheme(savedTheme);
    setLang(savedLang);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('faroty-theme', next);
      document.documentElement.setAttribute('data-theme', next);
      return next;
    });
  }, []);

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next = prev === 'fr' ? 'en' : 'fr';
      localStorage.setItem('faroty-lang', next);
      document.documentElement.lang = next === 'fr' ? 'fr' : 'en';
      window.dispatchEvent(new CustomEvent('faroty-lang-change', { detail: next }));
      return next;
    });
  }, []);

  const t = (key: string) => TRANSLATIONS[lang]?.[key] || TRANSLATIONS['fr']?.[key] || key;

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header id="siteHeader" className={scrolled ? 'scrolled' : ''}>
        <div className="wrap nav-inner">
          <Link href="/" className="logo">
            <img src="/faroty.png" alt="Faroty" className="logo-img" />
          </Link>
          <nav className="nav-links" aria-label="Navigation principale">
            {NAV_ITEMS.map(item => (
              <Link key={item.href} href={item.href} className={`navlink ${isActive(item.href) ? 'active' : ''}`}>
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="theme-toggle" id="themeToggle" onClick={toggleTheme} aria-label="Passer en mode sombre">
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
              )}
            </button>
            <button className="lang-toggle" id="langToggle" onClick={toggleLang} data-lang={lang}>
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
            <Link href="/contact" className="btn btn-primary btn-sm">{t('nav_cta')}</Link>
            <button className="burger" id="burger" onClick={toggleMenu} aria-label="Ouvrir le menu" aria-expanded={menuOpen}>
              <svg>{menuOpen ? <use href="#ic-close" /> : <use href="#ic-menu" />}</svg>
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobileMenu">
        <div className="wrap">
          {NAV_ITEMS.map(item => (
            <Link key={item.href} href={item.href} className="mlink" onClick={closeMenu}>
              {t(item.key)}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
