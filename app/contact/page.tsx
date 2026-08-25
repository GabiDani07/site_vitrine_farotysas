"use client";
import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useTranslations } from "../hooks/useTranslations";

export default function ContactPage() {
  useScrollReveal();
  const { t } = useTranslations();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section-contact" id="contact" style={{ paddingTop: 120 }}>
      <div className="wrap contact-grid">
        <div className="contact-info reveal" data-reveal="up">
          <span className="eyebrow">{t("contact_eyebrow")}</span>
          <h2 dangerouslySetInnerHTML={{ __html: t("contact_h2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("contact_p") }} />

          <div className="info-block">
            <div className="ic"><svg><use href="#ic-pin" /></svg></div>
            <div>
              <h4 dangerouslySetInnerHTML={{ __html: t("ci1_h4") }} />
              <p dangerouslySetInnerHTML={{ __html: t("ci1_p") }} />
            </div>
          </div>
          <div className="info-block">
            <div className="ic"><svg><use href="#ic-phone" /></svg></div>
            <div>
              <h4 dangerouslySetInnerHTML={{ __html: t("ci2_h4") }} />
              <p dangerouslySetInnerHTML={{ __html: t("ci2_p") }} />
            </div>
          </div>
          <div className="info-block">
            <div className="ic"><svg><use href="#ic-mail" /></svg></div>
            <div>
              <h4 dangerouslySetInnerHTML={{ __html: t("ci3_h4") }} />
              <p dangerouslySetInnerHTML={{ __html: t("ci3_p") }} />
            </div>
          </div>
          <div className="socials">
            <a href="https://www.facebook.com/farotyMe/" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Facebook"><svg><use href="#ic-fb" /></svg></a>
            <a href="https://www.linkedin.com/company/faroty" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn"><svg><use href="#ic-in" /></svg></a>
            <a href="https://www.instagram.com/farotyme" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram"><svg><use href="#ic-ig" /></svg></a>
            <a href="https://www.tiktok.com/@farotyme" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="TikTok"><svg><use href="#ic-tiktok" /></svg></a>
          </div>
        </div>

        <form className="contact-form reveal" data-reveal="up" id="contactForm" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="f-nom" dangerouslySetInnerHTML={{ __html: t("cf_label_nom") }} />
            <input id="f-nom" type="text" required placeholder={t("cf_placeholder_nom")} />
          </div>
          <div className="field">
            <label htmlFor="f-email" dangerouslySetInnerHTML={{ __html: t("cf_label_email") }} />
            <input id="f-email" type="email" required placeholder={t("cf_placeholder_email")} />
          </div>
          <div className="field">
            <label htmlFor="f-sujet" dangerouslySetInnerHTML={{ __html: t("cf_label_sujet") }} />
            <input id="f-sujet" type="text" required placeholder={t("cf_placeholder_sujet")} />
          </div>
          <div className="field">
            <label htmlFor="f-message" dangerouslySetInnerHTML={{ __html: t("cf_label_message") }} />
            <textarea id="f-message" required placeholder={t("cf_placeholder_message")}></textarea>
          </div>
          <button type="submit" className="btn btn-primary btn-ripple">
            <span dangerouslySetInnerHTML={{ __html: t("cf_submit") }} /> <svg><use href="#ic-arrow" /></svg>
          </button>
          <div className="form-msg" id="formMsg" role="status">
            {submitted && t("cf_success")}
          </div>
        </form>
      </div>
    </section>
  );
}
