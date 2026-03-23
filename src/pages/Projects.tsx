import { projects } from "@/data/projects";
import { Helmet } from "react-helmet-async";

export default function Projects() {
  return (
    <section className="grid gap-6">
      <Helmet>
        <title>Projets — Ikram Ait Mazouz</title>
        <meta
          name="description"
          content="Projets Java, Spring Boot, React et Hibernate."
        />
      </Helmet>
      <h2 className="text-2xl font-semibold">Projets</h2>
      <div style={{ display: "grid", gap: "24px" }}>
        {projects.map((p) => (
          <article
            key={p.title}
            className="border rounded-2xl p-4 hover:shadow"
          >
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-muted-foreground">{p.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {p.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: "2px 10px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.7)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-4 flex gap-3 text-sm">
              {p.link && (
                <a
                  className="underline"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Demo
                </a>
              )}
              {p.repo && (
                <a
                  className="underline"
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
