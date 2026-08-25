"use client";
import Link from "next/link";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useTranslations } from "../hooks/useTranslations";

export default function EquipePage() {
  useScrollReveal();
  const { t } = useTranslations();

  return (
    <section className="section-team" id="equipe" style={{ paddingTop: 120 }}>
      <div className="wrap">
        <div className="section-head center reveal" data-reveal="up">
          <span className="eyebrow">{t("equipe_eyebrow")}</span>
          <h2 dangerouslySetInnerHTML={{ __html: t("equipe_h2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("equipe_p") }} />
        </div>

        <div className="team-divider reveal" data-reveal="fade">
          <span className="divider-dot"></span>
          <span className="divider-line"></span>
          <span className="divider-dot"></span>
          <span className="divider-line"></span>
          <span className="divider-dot"></span>
        </div>

        <div className="team-grid">
          {/* Card 1 — Fondateur */}
          <div className="team-card" data-tilt>
            <div className="card-glow"></div>
            <div className="card-shine"></div>
            <div className="avatar-ring">
              <div className="avatar-pulse"></div>
              <img src="/PDG.jpg" alt="Théophile Tchuimbou" className="avatar avatar-img" />
            </div>
            <h3 dangerouslySetInnerHTML={{ __html: t("eq1_name") }} />
            <div className="role-badge">
              <span className="role-icon">&#9889;</span>
              <span className="role" dangerouslySetInnerHTML={{ __html: t("eq1_role") }} />
            </div>
            <p dangerouslySetInnerHTML={{ __html: t("eq1_p") }} />
            <div className="team-skills">
              <div className="skill-ring" data-pct="95">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">95%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq1_skill1") }} />
              </div>
              <div className="skill-ring" data-pct="90">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">90%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq1_skill2") }} />
              </div>
              <div className="skill-ring" data-pct="88">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">88%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq1_skill3") }} />
              </div>
            </div>
            <div className="team-socials">
              <a href="#" className="social-dot" aria-label="LinkedIn" title="LinkedIn"><svg><use href="#ic-in" /></svg></a>
              <a href="#" className="social-dot" aria-label="Email" title="Email"><svg><use href="#ic-mail" /></svg></a>
            </div>
          </div>

          {/* Card 2 — Cofondateur Commercial */}
          <div className="team-card" data-tilt>
            <div className="card-glow"></div>
            <div className="card-shine"></div>
            <div className="avatar-ring">
              <div className="avatar-pulse"></div>
              <img src="/Commercial.jpg" alt="Roland Beyeke" className="avatar avatar-img" />
            </div>
            <h3 dangerouslySetInnerHTML={{ __html: t("eq2_name") }} />
            <div className="role-badge">
              <span className="role-icon">&#128640;</span>
              <span className="role" dangerouslySetInnerHTML={{ __html: t("eq2_role") }} />
            </div>
            <p dangerouslySetInnerHTML={{ __html: t("eq2_p") }} />
            <div className="team-skills">
              <div className="skill-ring" data-pct="93">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">93%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq2_skill1") }} />
              </div>
              <div className="skill-ring" data-pct="90">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">90%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq2_skill2") }} />
              </div>
              <div className="skill-ring" data-pct="87">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">87%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq2_skill3") }} />
              </div>
            </div>
            <div className="team-socials">
              <a href="#" className="social-dot" aria-label="LinkedIn" title="LinkedIn"><svg><use href="#ic-in" /></svg></a>
              <a href="#" className="social-dot" aria-label="Email" title="Email"><svg><use href="#ic-mail" /></svg></a>
            </div>
          </div>

          {/* Card 3 — Cofondateur Financier */}
          <div className="team-card" data-tilt>
            <div className="card-glow"></div>
            <div className="card-shine"></div>
            <div className="avatar-ring">
              <div className="avatar-pulse"></div>
              <img src="/financier.jpg" alt="Steve Modjo" className="avatar avatar-img" />
            </div>
            <h3 dangerouslySetInnerHTML={{ __html: t("eq3_name") }} />
            <div className="role-badge">
              <span className="role-icon">&#128202;</span>
              <span className="role" dangerouslySetInnerHTML={{ __html: t("eq3_role") }} />
            </div>
            <p dangerouslySetInnerHTML={{ __html: t("eq3_p") }} />
            <div className="team-skills">
              <div className="skill-ring" data-pct="92">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">92%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq3_skill1") }} />
              </div>
              <div className="skill-ring" data-pct="88">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">88%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq3_skill2") }} />
              </div>
              <div className="skill-ring" data-pct="85">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" className="ring-bg" /><circle cx="30" cy="30" r="26" className="ring-fill" /></svg>
                <span className="ring-pct">85%</span>
                <span className="ring-label" dangerouslySetInnerHTML={{ __html: t("eq3_skill3") }} />
              </div>
            </div>
            <div className="team-socials">
              <a href="#" className="social-dot" aria-label="LinkedIn" title="LinkedIn"><svg><use href="#ic-in" /></svg></a>
              <a href="#" className="social-dot" aria-label="Email" title="Email"><svg><use href="#ic-mail" /></svg></a>
            </div>
          </div>
        </div>

        <div className="team-baseline reveal" data-reveal="up">
          <p dangerouslySetInnerHTML={{ __html: t("equipe_baseline") }} />
          <Link href="/organigramme" className="btn btn-primary" style={{ marginTop: 24 }}>
            {t("equipe_btn")} <svg><use href="#ic-arrow" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
