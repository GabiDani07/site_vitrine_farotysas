"use client";
import Link from "next/link";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useTranslations } from "./hooks/useTranslations";

export default function Home() {
  useScrollReveal();
  const { t } = useTranslations();

  return (
    <>
      {/* HERO */}
      <section className="hero" id="accueil">
        <div className="hero-slideshow" aria-hidden="true">
          <div className="slide"></div>
          <div className="slide"></div>
          <div className="slide"></div>
          <div className="slide"></div>
          <div className="slide"></div>
          <div className="slide"></div>
          <div className="slide"></div>
          <div className="slide"></div>
        </div>
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-grid"></div>
          <div className="orbit orbit-1"></div>
          <div className="orbit orbit-2"></div>
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <span className="spark s1"></span>
          <span className="spark s2"></span>
          <span className="spark s3"></span>
          <span className="spark s4"></span>
        </div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <span
              className="eyebrow reveal"
              data-reveal="fade"
              dangerouslySetInnerHTML={{ __html: t("hero_eyebrow") }}
            />
            <h1
              className="reveal"
              data-reveal="up"
              dangerouslySetInnerHTML={{ __html: t("hero_h1") }}
            />
            <p
              className="lead reveal"
              data-reveal="up"
              dangerouslySetInnerHTML={{ __html: t("hero_lead") }}
            />
            <div className="hero-cta reveal" data-reveal="up">
              <Link href="/histoire" className="btn btn-primary">
                {t("hero_cta1")}{" "}
                <svg>
                  <use href="#ic-arrow" />
                </svg>
              </Link>
              <Link href="/solutions" className="btn btn-ghost">
                {t("hero_cta2")}
              </Link>
            </div>
          </div>
          <div className="hero-visual reveal" data-reveal="fade">
            <div className="tontine-ring" id="tontineRing">
              <svg viewBox="0 0 320 320" className="ring-svg">
                <circle cx="160" cy="160" r="132" className="ring-track" />
                <circle
                  cx="160"
                  cy="160"
                  r="132"
                  className="ring-progress"
                />
                <g className="ring-ticks"></g>
              </svg>
              <div className="ring-core">
                <span className="ring-label">{t("hero_ring_label")}</span>
                <span className="ring-value">{t("hero_ring_value")}</span>
                <span className="ring-sub">{t("hero_ring_sub")}</span>
              </div>
              <div className="ring-node n1">
                <img src="/crowdfunding.png" alt="Crowdfundly" />
              </div>
              <div className="ring-node n2">
                <img src="/mycollect.webp" alt="My Collect" />
              </div>
              <div className="ring-node n3">
                <img src="/epass.webp" alt="ePass" />
              </div>
              <div className="ring-node n4">
                <img src="/business%20page.png" alt="BusinessPage" />
              </div>
              <div className="ring-node n5">
                <img src="/farotyapp.webp" alt="Faroty App" />
              </div>
              <div className="ring-node n6">
                <img src="/asso+.webp" alt="ASSO+" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stats-bar">
        <div className="wrap stats-grid">
          <div className="stat reveal" data-reveal="up">
            <div className="num" data-count="9000" data-suffix="+">
              0
            </div>
            <div className="lbl">{t("stat1_lbl")}</div>
          </div>
          <div className="stat reveal" data-reveal="up">
            <div className="num" data-count="155" data-suffix="M FCFA">
              0
            </div>
            <div className="lbl">{t("stat2_lbl")}</div>
          </div>
          <div className="stat reveal" data-reveal="up">
            <div className="num" data-count="3000" data-suffix="+">
              0
            </div>
            <div className="lbl">{t("stat3_lbl")}</div>
          </div>
          <div className="stat reveal" data-reveal="up">
            <div className="num" data-count="2018" data-suffix="">
              0
            </div>
            <div className="lbl">{t("stat4_lbl")}</div>
          </div>
        </div>
      </section>
    </>
  );
}
