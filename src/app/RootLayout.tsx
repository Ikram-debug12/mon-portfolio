import { Outlet, NavLink } from "react-router-dom";

export default function RootLayout() {
  return (
    <div
      style={{ minHeight: "100vh", backgroundColor: "#0a0a0a", color: "white" }}
    >
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          backgroundColor: "rgba(10,10,10,0.9)",
          backdropFilter: "blur(12px)",
        }}
      >
        <nav
          style={{
            maxWidth: "1152px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
          }}
        >
          <NavLink
            to="/"
            style={{
              fontWeight: "800",
              fontSize: "20px",
              letterSpacing: "-1px",
              color: "#a78bfa",
              textDecoration: "none",
            }}
          >
            &lt;MonPortfolio /&gt;
          </NavLink>
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
            {[
              { to: "/projects", label: "Projets" },
              { to: "/experience", label: "Parcours" },
              { to: "/education", label: "Formations" },
              { to: "/certifications", label: "Certifications" },
              { to: "/contact", label: "Contact" },
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  color: isActive ? "#a78bfa" : "rgba(255,255,255,0.55)",
                  textDecoration: "none",
                  fontWeight: isActive ? "600" : "500",
                  fontSize: "14px",
                  transition: "color 0.2s",
                })}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main
        style={{ maxWidth: "1152px", margin: "0 auto", padding: "48px 24px" }}
      >
        <Outlet />
      </main>
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          padding: "24px",
          textAlign: "center",
          fontSize: "13px",
          color: "rgba(255,255,255,0.3)",
        }}
      >
        © {new Date().getFullYear()} • Ikram Ait Mazouz
      </footer>
    </div>
  );
}
