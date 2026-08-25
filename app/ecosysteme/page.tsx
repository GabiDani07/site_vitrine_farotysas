"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useTranslations } from "../hooks/useTranslations";

export default function EcosystemePage() {
  useScrollReveal();
  const { t } = useTranslations();

  return (
    <section className="section-eco" id="ecosysteme" style={{ paddingTop: 120 }}>
      <div className="wrap">
        <div className="section-head center reveal" data-reveal="up">
          <span className="eyebrow">{t("eco_eyebrow")}</span>
          <h2 dangerouslySetInnerHTML={{ __html: t("eco_h2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("eco_p") }} />
        </div>

        <div className="eco-wrap reveal" data-reveal="fade">
          <svg className="eco-lines" viewBox="0 0 640 580" aria-hidden="true">
            <path className="eco-path" d="M320 260 L320 60" />
            <path className="eco-path" d="M320 260 L540 160" />
            <path className="eco-path" d="M320 260 L540 380" />
            <path className="eco-path" d="M320 260 L100 380" />
            <path className="eco-path dashed" d="M320 260 L100 160" />
            <path className="eco-path" d="M320 260 L320 500" />
          </svg>

          <div className="eco-center">
            <span>FAROTY</span>
            <small>{t("eco_center_label")}</small>
          </div>

          <button className="eco-node eco-n1" data-label="Plateforme de financement participatif (crowdfunding) pour projets sociaux et entrepreneurs">
            <img src="/crowdfunding.png" alt="Crowdfundly" className="eco-logo" />
            <strong>Crowdfundly</strong><span>Novembre 2018</span>
          </button>
          <button className="eco-node eco-n2" data-label="Portefeuille cloud universel de la solidarité">
            <img src="/mycollect.webp" alt="My Collect" className="eco-logo" />
            <strong>My Collect</strong><span>Juillet 2022</span>
          </button>
          <button className="eco-node eco-n3" data-label="Billetterie et interaction événementielle 100% numérique">
            <img src="/epass.webp" alt="ePass" className="eco-logo" />
            <strong>ePass</strong><span>Août 2022</span>
          </button>
          <button className="eco-node eco-n4" data-label="E-commerce instantané pour PME et micro-marchands">
            <img src="/business%20page.png" alt="BusinessPage" className="eco-logo" />
            <strong>BusinessPage</strong><span>Novembre 2022</span>
          </button>
          <button className="eco-node eco-n5" data-label="Super-App financière disponible sur Android et iOS">
            <img src="/farotyapp.webp" alt="Faroty App" className="eco-logo" />
            <strong>Faroty App</strong><span>Mars 2024</span>
          </button>
          <button className="eco-node eco-n6" data-label="Système d'exploitation des tontines (Njangi) et associations">
            <img src="/asso+.webp" alt="ASSO+" className="eco-logo" />
            <strong>ASSO+</strong><span>Juillet 2024</span>
          </button>

          <div className="eco-tooltip" id="ecoTooltip">{t("eco_tooltip")}</div>
        </div>
      </div>
    </section>
  );
}
