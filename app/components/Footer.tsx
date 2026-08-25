"use client";
import Link from 'next/link';
import { useTranslations } from '../hooks/useTranslations';

export default function Footer() {
  const { t } = useTranslations();

  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <Link href="/" className="logo">
              <img src="/faroty.png" alt="Faroty" className="logo-img" />
            </Link>
            <p>{t('footer_tagline')}</p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/farotyMe/" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Facebook"><svg><use href="#ic-fb" /></svg></a>
              <a href="https://www.linkedin.com/company/faroty" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn"><svg><use href="#ic-in" /></svg></a>
              <a href="https://www.instagram.com/farotyme" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram"><svg><use href="#ic-ig" /></svg></a>
              <a href="https://www.tiktok.com/@farotyme" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="TikTok"><svg><use href="#ic-tiktok" /></svg></a>
            </div>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">{t('footer_nav_h')}</h4>
            <nav className="footer-links" aria-label="Navigation">
              <Link href="/">{t('nav_accueil')}</Link>
              <Link href="/histoire">{t('nav_histoire')}</Link>
              <Link href="/solutions">{t('nav_solutions')}</Link>
              <Link href="/ecosysteme">{t('nav_ecosysteme')}</Link>
            </nav>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">{t('footer_entreprise_h')}</h4>
            <nav className="footer-links" aria-label="Entreprise">
              <Link href="/impact">{t('nav_impact')}</Link>
              <Link href="/equipe">{t('nav_equipe')}</Link>
              <Link href="/contact">{t('nav_contact')}</Link>
              <a href="#">{t('footer_careers')}</a>
            </nav>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">{t('footer_contact_h')}</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-7.4 7-12.4A7 7 0 105 9.6C5 14.6 12 22 12 22z"/><circle cx="12" cy="9.6" r="2.4"/></svg>
                <span>{t('footer_location')}</span>
              </div>
              <div className="footer-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>
                <span>{t('footer_email')}</span>
              </div>
              <div className="footer-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h3l1.6 4.2-2 1.6a12 12 0 006.6 6.6l1.6-2L20 16v3a1.6 1.6 0 01-1.7 1.6C10.7 20 4 13.3 3.4 5.7A1.6 1.6 0 015 4z"/></svg>
                <span>{t('footer_phone')}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; <span id="year">{new Date().getFullYear()}</span> Faroty SAS. {t('footer_copy')}</p>
        </div>
      </div>
    </footer>
  );
}
