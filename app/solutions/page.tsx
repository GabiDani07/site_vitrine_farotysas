"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useSlider } from "../hooks/useSlider";
import { useTranslations } from "../hooks/useTranslations";

export default function SolutionsPage() {
  useScrollReveal();
  useSlider();
  const { t } = useTranslations();

  return (
    <section className="section-solutions" id="solutions" style={{ paddingTop: 120 }}>
      <div className="wrap">
        <div className="section-head reveal" data-reveal="up">
          <span className="eyebrow">{t("sol_eyebrow")}</span>
          <h2 dangerouslySetInnerHTML={{ __html: t("sol_h2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("sol_p") }} />
        </div>

        <div className="slider" id="solSlider">
          <div className="slider-track" id="sliderTrack">
            <article className="sol-card">
              <img src="/crowdfunding.png" alt="Crowdfundly" className="sol-logo" />
              <span className="sol-tag">{t("sol6_tag")}</span>
              <h3 dangerouslySetInnerHTML={{ __html: t("sol6_h3") }} />
              <p className="sol-concept" dangerouslySetInnerHTML={{ __html: t("sol6_concept") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol6_detail") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol6_feat") }} />
            </article>

            <article className="sol-card">
              <img src="/mycollect.webp" alt="My Collect" className="sol-logo" />
              <span className="sol-tag">{t("sol1_tag")}</span>
              <h3 dangerouslySetInnerHTML={{ __html: t("sol1_h3") }} />
              <p className="sol-concept" dangerouslySetInnerHTML={{ __html: t("sol1_concept") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol1_detail") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol1_feat") }} />
            </article>

            <article className="sol-card">
              <img src="/epass.webp" alt="ePass" className="sol-logo" />
              <span className="sol-tag">{t("sol2_tag")}</span>
              <h3 dangerouslySetInnerHTML={{ __html: t("sol2_h3") }} />
              <p className="sol-concept" dangerouslySetInnerHTML={{ __html: t("sol2_concept") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol2_detail") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol2_feat") }} />
            </article>

            <article className="sol-card">
              <img src="/business%20page.png" alt="BusinessPage" className="sol-logo" />
              <span className="sol-tag">{t("sol3_tag")}</span>
              <h3 dangerouslySetInnerHTML={{ __html: t("sol3_h3") }} />
              <p className="sol-concept" dangerouslySetInnerHTML={{ __html: t("sol3_concept") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol3_detail") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol3_feat") }} />
            </article>

            <article className="sol-card">
              <img src="/farotyapp.webp" alt="Faroty App" className="sol-logo" />
              <span className="sol-tag">{t("sol4_tag")}</span>
              <h3 dangerouslySetInnerHTML={{ __html: t("sol4_h3") }} />
              <p className="sol-concept" dangerouslySetInnerHTML={{ __html: t("sol4_concept") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol4_detail") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol4_feat") }} />
            </article>

            <article className="sol-card">
              <img src="/asso+.webp" alt="ASSO+" className="sol-logo" />
              <span className="sol-tag">{t("sol5_tag")}</span>
              <h3 dangerouslySetInnerHTML={{ __html: t("sol5_h3") }} />
              <p className="sol-concept" dangerouslySetInnerHTML={{ __html: t("sol5_concept") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol5_detail") }} />
              <p dangerouslySetInnerHTML={{ __html: t("sol5_feat") }} />
            </article>
          </div>

          <button className="slider-arrow prev" id="prevBtn" aria-label="Solution précédente">
            <svg><use href="#ic-chev-l" /></svg>
          </button>
          <button className="slider-arrow next" id="nextBtn" aria-label="Solution suivante">
            <svg><use href="#ic-chev-r" /></svg>
          </button>

          <div className="slider-dots" id="sliderDots"></div>
        </div>
      </div>
    </section>
  );
}
