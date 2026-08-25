"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useTranslations } from "../hooks/useTranslations";

export default function OrganigrammePage() {
  useScrollReveal();
  const { t } = useTranslations();

  return (
    <section className="section-organigramme" id="organigramme" style={{ paddingTop: 120 }}>
      <div className="wrap">
        <div className="section-head center reveal" data-reveal="up">
          <span className="eyebrow">{t("org_eyebrow")}</span>
          <h2 dangerouslySetInnerHTML={{ __html: t("org_h2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("org_p") }} />
        </div>

        <div className="org-tree">
          {/* ÉTAGE 1 — PDG */}
          <div className="org-level org-level-1">
            <div className="org-connector-down"></div>
            <div className="org-card org-card-ceo reveal" data-reveal="up">
              <img src="/PDG.jpg" alt="Théophile Tchuimbou" className="org-photo org-photo-lg" />
              <div className="org-info">
                <h3 dangerouslySetInnerHTML={{ __html: t("org_ceo_name") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_ceo_role") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_ceo_since") }} />
                <p dangerouslySetInnerHTML={{ __html: t("org_ceo_p") }} />
              </div>
            </div>
          </div>

          <div className="org-branch">
            <div className="org-branch-line"></div>
          </div>

          {/* ÉTAGE 2 — Cofondateurs */}
          <div className="org-level org-level-2">
            <div className="org-card reveal" data-reveal="up">
              <div className="org-connector-up"></div>
              <img src="/Commercial.jpg" alt="Roland Beyeke" className="org-photo" />
              <div className="org-info">
                <h4 dangerouslySetInnerHTML={{ __html: t("org_cof_name1") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_cof_role1") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_cof_since1") }} />
                <p dangerouslySetInnerHTML={{ __html: t("org_cof_p1") }} />
              </div>
            </div>

            <div className="org-card reveal" data-reveal="up">
              <div className="org-connector-up"></div>
              <img src="/financier.jpg" alt="Steve Modjo" className="org-photo" />
              <div className="org-info">
                <h4 dangerouslySetInnerHTML={{ __html: t("org_cof_name2") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_cof_role2") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_cof_since2") }} />
                <p dangerouslySetInnerHTML={{ __html: t("org_cof_p2") }} />
              </div>
            </div>

            <div className="org-card reveal" data-reveal="up">
              <div className="org-connector-up"></div>
              <img src="/assistance.jpg" alt="Hermann Fogaing" className="org-photo" />
              <div className="org-info">
                <h4 dangerouslySetInnerHTML={{ __html: t("org_cof_name3") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_cof_role3") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_cof_since3") }} />
                <p dangerouslySetInnerHTML={{ __html: t("org_cof_p3") }} />
              </div>
            </div>
          </div>

          <div className="org-branch">
            <div className="org-branch-line"></div>
          </div>

          {/* ÉTAGE 3 — Managers */}
          <div className="org-level org-level-3">
            <div className="org-card org-card-sm reveal" data-reveal="up">
              <div className="org-connector-up"></div>
              <img src="/Technologie.jpg" alt="Thibaut Tsague" className="org-photo" />
              <div className="org-info">
                <h4 dangerouslySetInnerHTML={{ __html: t("org_mgr_name1") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_mgr_role1") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_mgr_since1") }} />
              </div>
            </div>

            <div className="org-card org-card-sm reveal" data-reveal="up">
              <div className="org-connector-up"></div>
              <img src="/RH.jpg" alt="Abigail Ada" className="org-photo" />
              <div className="org-info">
                <h4 dangerouslySetInnerHTML={{ __html: t("org_mgr_name2") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_mgr_role2") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_mgr_since2") }} />
              </div>
            </div>

            <div className="org-card org-card-sm reveal" data-reveal="up">
              <div className="org-connector-up"></div>
              <img src="/chef.jpg" alt="Morelle Manfouo" className="org-photo" />
              <div className="org-info">
                <h4 dangerouslySetInnerHTML={{ __html: t("org_mgr_name3") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_mgr_role3") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_mgr_since3") }} />
              </div>
            </div>

            <div className="org-card org-card-sm reveal" data-reveal="up">
              <div className="org-connector-up"></div>
              <img src="/communication.jpg" alt="Vadess Kamgang" className="org-photo" />
              <div className="org-info">
                <h4 dangerouslySetInnerHTML={{ __html: t("org_mgr_name4") }} />
                <span className="org-role" dangerouslySetInnerHTML={{ __html: t("org_mgr_role4") }} />
                <span className="org-since" dangerouslySetInnerHTML={{ __html: t("org_mgr_since4") }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
