"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useTranslations } from "../hooks/useTranslations";

export default function ImpactPage() {
  useScrollReveal();
  const { t } = useTranslations();

  return (
    <section className="section-impact" id="impact" style={{ paddingTop: 120 }}>
      <div className="impact-slideshow" aria-hidden="true">
        <div className="impact-slide"></div>
        <div className="impact-slide"></div>
        <div className="impact-slide"></div>
        <div className="impact-slide"></div>
        <div className="impact-slide"></div>
      </div>
      <div className="wrap">
        <div className="section-head light reveal" data-reveal="up">
          <span className="eyebrow">{t("impact_eyebrow")}</span>
          <h2 dangerouslySetInnerHTML={{ __html: t("impact_h2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("impact_p") }} />
        </div>

        <div className="impact-grid">
          <div className="impact-card reveal" data-reveal="up">
            <div className="ic"><svg><use href="#ic-users" /></svg></div>
            <div className="num" data-count="9000" data-suffix="+">0</div>
            <div className="lbl">{t("imp1_lbl")}</div>
          </div>
          <div className="impact-card reveal" data-reveal="up">
            <div className="ic"><svg><use href="#ic-coin" /></svg></div>
            <div className="num" data-count="155" data-suffix="M FCFA">0</div>
            <div className="lbl">{t("imp2_lbl")}</div>
          </div>
          <div className="impact-card reveal" data-reveal="up">
            <div className="ic"><svg><use href="#ic-folder" /></svg></div>
            <div className="num" data-count="3000" data-suffix="+">0</div>
            <div className="lbl">{t("imp3_lbl")}</div>
          </div>
          <div className="impact-card reveal" data-reveal="up">
            <div className="ic"><svg><use href="#ic-globe" /></svg></div>
            <div className="num" data-count="2018" data-suffix="">0</div>
            <div className="lbl">{t("imp4_lbl")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
