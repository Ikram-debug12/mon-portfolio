import { Helmet } from "react-helmet-async";

export default function Contact() {
  return (
    <section style={{ display: "grid", gap: "24px" }}>
      <Helmet>
        <title>Contact — Ikram Ait Mazouz</title>
        <meta name="description" content="Contacter Ikram Ait Mazouz." />
      </Helmet>
      <h2 style={{ fontSize: "24px", fontWeight: "700" }}>Contact</h2>
      <p style={{ color: "rgba(255,255,255,0.6)" }}>
        N'hésitez pas à me contacter pour toute opportunité ou collaboration.
      </p>
      <div style={{ display: "grid", gap: "16px" }}>
        <a
          href="mailto:i.aitmazouz@uca.ac.ma"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "16px",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
            textDecoration: "none",
            color: "white",
          }}
        >
          <span style={{ fontSize: "20px" }}>✉️</span>
          <div>
            <p style={{ fontWeight: "600", fontSize: "14px" }}>Email</p>
            <p style={{ color: "#a78bfa", fontSize: "13px" }}>
              i.aitmazouz@uca.ac.ma
            </p>
          </div>
        </a>
        <a
          href="https://github.com/ikram-debug12"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "16px",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
            textDecoration: "none",
            color: "white",
          }}
        >
          <span style={{ fontSize: "20px" }}>🐙</span>
          <div>
            <p style={{ fontWeight: "600", fontSize: "14px" }}>GitHub</p>
            <p style={{ color: "#a78bfa", fontSize: "13px" }}>ikram-debug12</p>
          </div>
        </a>
      </div>
    </section>
  );
}
