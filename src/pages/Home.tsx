import { profile } from "@/data/profile";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "48px",
        alignItems: "center",
      }}
    >
      <Helmet>
        <title>{profile.name} — Portfolio</title>
      </Helmet>
      <div>
        <h1 style={{ fontSize: "42px", fontWeight: "800", lineHeight: "1.1" }}>
          {profile.name}
        </h1>
        <p style={{ fontSize: "18px", color: "#a78bfa", marginTop: "8px" }}>
          {profile.role}
        </p>
        <p
          style={{
            marginTop: "16px",
            color: "rgba(255,255,255,0.6)",
            lineHeight: "1.7",
          }}
        >
          {profile.about}
        </p>
        <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
          <Link
            to="/projects"
            style={{
              padding: "10px 20px",
              backgroundColor: "#a78bfa",
              color: "black",
              borderRadius: "999px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "14px",
            }}
          >
            Voir les projets
          </Link>
          <Link
            to="/contact"
            style={{
              padding: "10px 20px",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "white",
              borderRadius: "999px",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Contact
          </Link>
        </div>
        <div
          style={{
            marginTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {profile.skills.map((s) => (
            <span
              key={s}
              style={{
                padding: "4px 12px",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "999px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <div>
        <img
          src="/certs/photo.jpeg"
          alt={profile.name}
          style={{
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </div>
    </section>
  );
}
