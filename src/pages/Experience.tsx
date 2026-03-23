import { Helmet } from "react-helmet-async";

export default function Experience() {
  return (
    <section style={{ display: "grid", gap: "24px" }}>
      <Helmet>
        <title>Parcours — Ikram Ait Mazouz</title>
        <meta
          name="description"
          content="Parcours académique de Ikram Ait Mazouz."
        />
      </Helmet>
      <h2 style={{ fontSize: "24px", fontWeight: "700" }}>Parcours</h2>
      <p style={{ color: "rgba(255,255,255,0.6)" }}>
        Étudiante en Licence SIR à la FST Marrakech, passionnée par le
        développement logiciel.
      </p>
      <div style={{ display: "grid", gap: "16px" }}>
        <div
          style={{
            padding: "20px",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <h3 style={{ fontWeight: "600", fontSize: "16px" }}>
                Étudiante en Licence SIR
              </h3>
              <p
                style={{ color: "#a78bfa", fontSize: "14px", marginTop: "4px" }}
              >
                FST Marrakech
              </p>
            </div>
            <span
              style={{
                fontSize: "12px",
                color: "rgba(255,255,255,0.4)",
                whiteSpace: "nowrap",
              }}
            >
              2023 — présent
            </span>
          </div>
          <p
            style={{
              marginTop: "12px",
              fontSize: "13px",
              color: "rgba(255,255,255,0.6)",
              lineHeight: "1.6",
            }}
          >
            Formation en Systèmes Informatiques Répartis. Projets en Java EE,
            Spring Boot, Hibernate, React et Thymeleaf.
          </p>
        </div>
        <div
          style={{
            padding: "20px",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <h3 style={{ fontWeight: "600", fontSize: "16px" }}>
                DEUST MIPC
              </h3>
              <p
                style={{ color: "#a78bfa", fontSize: "14px", marginTop: "4px" }}
              >
                FST Marrakech
              </p>
            </div>
            <span
              style={{
                fontSize: "12px",
                color: "rgba(255,255,255,0.4)",
                whiteSpace: "nowrap",
              }}
            >
              2021 — 2023
            </span>
          </div>
          <p
            style={{
              marginTop: "12px",
              fontSize: "13px",
              color: "rgba(255,255,255,0.6)",
              lineHeight: "1.6",
            }}
          >
            Diplôme d'études universitaires scientifiques et techniques en
            Mathématiques, Informatique, Physique et Chimie.
          </p>
        </div>
      </div>
    </section>
  );
}
