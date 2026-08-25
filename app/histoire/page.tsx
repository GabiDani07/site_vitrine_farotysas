"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useTranslations } from "../hooks/useTranslations";

export default function HistoirePage() {
  useScrollReveal();
  const { t } = useTranslations();

  return (
    <section className="section-histoire" id="histoire" style={{ paddingTop: 120 }}>
      <div className="wrap">
        <div className="section-head reveal" data-reveal="up">
          <span className="eyebrow">{t("histoire_eyebrow")}</span>
          <h2 dangerouslySetInnerHTML={{ __html: t("histoire_h2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("histoire_p") }} />
        </div>

        <div className="timeline" id="timeline">
          <div className="t-group reveal" data-reveal="up">
            <span className="t-group-icon">🛠️</span>
            <h3 dangerouslySetInnerHTML={{ __html: t("tg1") }} />
          </div>

          <div className="t-item left">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti1_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti1_h4a") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti1_p1a") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti1_h4b") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti1_p1b") }} />
          </div>

          <div className="t-item right">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti2_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti2_h4") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti2_p") }} />
          </div>

          <div className="t-group reveal" data-reveal="up">
            <span className="t-group-icon">🚀</span>
            <h3 dangerouslySetInnerHTML={{ __html: t("tg2") }} />
          </div>

          <div className="t-item left">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti3_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti3_h4") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti3_p") }} />
          </div>

          <div className="t-item right">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti4_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti4_h4a") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti4_p1a") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti4_h4b") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti4_p1b") }} />
          </div>

          <div className="t-item left">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti5_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti5_h4") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti5_p") }} />
            <ul className="t-list">
              <li dangerouslySetInnerHTML={{ __html: t("ti5_li1") }} />
              <li dangerouslySetInnerHTML={{ __html: t("ti5_li2") }} />
              <li dangerouslySetInnerHTML={{ __html: t("ti5_li3") }} />
            </ul>
          </div>

          <div className="t-group reveal" data-reveal="up">
            <span className="t-group-icon">🏢</span>
            <h3 dangerouslySetInnerHTML={{ __html: t("tg3") }} />
          </div>

          <div className="t-item right">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti6_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti6_h4") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti6_p") }} />
          </div>

          <div className="t-item left">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti7_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti7_h4") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti7_p") }} />
            <ul className="t-list">
              <li dangerouslySetInnerHTML={{ __html: t("ti7_li1") }} />
              <li dangerouslySetInnerHTML={{ __html: t("ti7_li2") }} />
              <li dangerouslySetInnerHTML={{ __html: t("ti7_li3") }} />
            </ul>
          </div>

          <div className="t-item right">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti8_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti8_h4") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti8_p") }} />
          </div>

          <div className="t-group reveal" data-reveal="up">
            <span className="t-group-icon">📈</span>
            <h3 dangerouslySetInnerHTML={{ __html: t("tg4") }} />
          </div>

          <div className="t-item left">
            <span className="t-node"></span>
            <div className="t-date" dangerouslySetInnerHTML={{ __html: t("ti9_date") }} />
            <h4 dangerouslySetInnerHTML={{ __html: t("ti9_h4") }} />
            <p dangerouslySetInnerHTML={{ __html: t("ti9_p") }} />
          </div>
        </div>
      </div>
    </section>
  );
}
