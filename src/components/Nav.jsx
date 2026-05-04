import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getSession, logout } from "../auth/authStore";
const PAGES = [
  { name: "Home",        path: "/" },
  { name: "About",       path: "/about" },
  { name: "Services",    path: "/services" },
  { name: "Doctors",     path: "/doctors" },
  { name: "Contact",     path: "/contact" },
  { name: "Appointment", path: "/appointment" },
    
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const nav = useNavigate();
const session = getSession(); // null if not logged in

  return (
    <header style={{ fontFamily: "DM Sans, Georgia, sans-serif", position: "sticky", top: 0, zIndex: 200 }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes ping {
          0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.5); }
          70%      { box-shadow: 0 0 0 6px rgba(239,68,68,0); }
        }

        .nav-link {
          color: #475569;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding: 7px 14px;
          border-radius: 8px;
          transition: all .18s;
          position: relative;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: #0077b6;
          background: #eff6ff;
        }
        .nav-link.active {
          color: #0077b6;
          background: #eff6ff;
          font-weight: 600;
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 2px;
          background: #0077b6;
          border-radius: 999px;
        }

        .appt-btn {
          background: #0077b6;
          color: #fff !important;
          border-radius: 8px;
          padding: 8px 18px !important;
          font-weight: 700 !important;
          font-size: 13px !important;
          box-shadow: 0 2px 10px rgba(0,119,182,.2);
          transition: all .18s !important;
        }
        .appt-btn:hover {
          background: #005f99 !important;
          color: #fff !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 16px rgba(0,119,182,.3) !important;
        }
        .appt-btn::after { display: none !important; }

        .top-bar-link {
          color: #64748b;
          text-decoration: none;
          font-size: 12.5px;
          transition: color .15s;
        }
        .top-bar-link:hover { color: #0077b6; }

        .hamburger {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 8px;
          width: 38px; height: 38px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; cursor: pointer;
          color: #0077b6;
          transition: all .15s;
        }
        .hamburger:hover { background: #dbeafe; }

        .mobile-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          color: #334155;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          border-bottom: 1px solid #f1f5f9;
          transition: all .15s;
        }
        .mobile-link:hover, .mobile-link.active {
          background: #eff6ff;
          color: #0077b6;
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-btn  { display: flex !important; }
          .top-bar     { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-btn  { display: none !important; }
          .mobile-menu { display: none !important; }
        }
      `}</style>

      {/* ── Top info bar ── */}
      <div className="top-bar" style={{
        background: "#f8fafc",
        borderBottom: "1px solid #e2e8f0",
        padding: "7px 2rem",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: 8,
        }}>
          {/* Left — address */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 12 }}>📍</span>
            <span style={{ color: "#64748b", fontSize: 12 }}>
              Gurudwara Road, Seethammadara, Visakhapatnam — 530013
            </span>
          </div>

          {/* Right — phone + emergency */}
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <a href="tel:+918919695571" className="top-bar-link">
              📞 +91 8919695571
            </a>
            <div style={{ width: 1, height: 14, background: "#e2e8f0" }} />
            <a href="tel:+918978999195" style={{
              display: "flex", alignItems: "center", gap: 5,
              background: "#fff5f5", border: "1px solid #fecaca",
              color: "#dc2626", fontSize: 12, fontWeight: 700,
              padding: "3px 10px", borderRadius: 999,
              textDecoration: "none", letterSpacing: .3,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#ef4444", display: "inline-block",
                animation: "ping 1.5s ease-in-out infinite",
              }} />
              Emergency: +91 8919695571
            </a>
          </div>
        </div>
      </div>

      {/* ── Main navbar ── */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #e2e8f0",
        boxShadow: "0 2px 12px rgba(0,0,0,.05)",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          padding: "0 2rem", height: 68,
        }}>

          {/* ── Logo ── */}
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 10, flexShrink: 0,
              background: "linear-gradient(135deg,#0077b6,#00b4d8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, boxShadow: "0 2px 10px rgba(0,119,182,.25)",
            }}>🏥</div>
            <div>
              <div style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 700, fontSize: 17, color: "#0a1628",
                lineHeight: 1.2,
              }}>
                Queen's NRI Hospital
              </div>
              <div style={{ color: "#94a3b8", fontSize: 10.5, letterSpacing: .5 }}>
                NABH Accredited · Super Speciality
              </div>
            </div>
          </Link>

          {/* ── Desktop nav links ── */}
         
            <nav
  className="desktop-nav"
  style={{ display: "flex", alignItems: "center", gap: 2 }}
>
  {PAGES.map((p) => (
    <Link
      key={p.name}
      to={p.path}
      className={`nav-link${
        p.name === "Appointment" ? " appt-btn" : ""
      }${currentPath === p.path && p.name !== "Appointment" ? " active" : ""}`}
    >
      {p.name === "Appointment" ? "📅 " + p.name : p.name}
    </Link>
  ))}

  {session ? (
  <button
    className="nav-link"
    onClick={() => {
      logout();
      nav("/login");
    }}
    style={{
      border: "none",
      background: "transparent",
      cursor: "pointer",
      color: "#ef4444",
      fontWeight: 600,
    }}
  >
    Logout
  </button>
) : (
  <>
    {/* 👤 Sign Up */}
    <Link
      to="/signup"
      className={`nav-link${
        currentPath === "/signup" ? " active" : ""
      }`}
      style={{
        background: "#22c55e",
        color: "#fff",
        fontWeight: 600,
      }}
    >
      Sign Up
    </Link>

    {/* 🔐 Login */}
    <Link
      to="/login"
      className={`nav-link${
        currentPath === "/login" ? " active" : ""
      }`}
    >
      Login
    </Link>
  </>
)}
  
</nav>
         

          {/* ── Mobile hamburger ── */}
          <button
            className="mobile-btn hamburger"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>

        </div>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div className="mobile-menu" style={{
          background: "#fff",
          borderBottom: "1px solid #e2e8f0",
          boxShadow: "0 8px 24px rgba(0,0,0,.08)",
        }}>
          {/* contact strip */}
          <div style={{
            padding: "10px 20px",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            display: "flex", gap: 16,
          }}>
            <a href="tel:+918912827777" style={{ color:"#64748b", fontSize:12, textDecoration:"none" }}>
              📞 891 282 7777
            </a>
            <a href="tel:+918978999195" style={{ color:"#dc2626", fontSize:12, fontWeight:700, textDecoration:"none" }}>
              🚨 Emergency
            </a>
          </div>

          {PAGES.map((p) => (
  <Link
    key={p.name}
    to={p.path}
    onClick={() => setOpen(false)}
    className={`mobile-link${currentPath === p.path ? " active" : ""}`}
  >
    {p.name === "Home" && <span>🏠</span>}
    {p.name === "About" && <span>ℹ️</span>}
    {p.name === "Services" && <span>🏥</span>}
    {p.name === "Doctors" && <span>🩺</span>}
    {p.name === "Contact" && <span>📞</span>}
    {p.name === "Appointment" && <span>📅</span>}
    {p.name}

    {currentPath === p.path && (
      <span
        style={{
          marginLeft: "auto",
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#0077b6",
          display: "inline-block",
        }}
      />
    )}
  </Link>
))}

{session ? (
  <button
    onClick={() => {
      logout();
      setOpen(false);
      nav("/login");
    }}
    className="mobile-link"
    style={{
      width: "100%",
      background: "transparent",
      border: "none",
      cursor: "pointer",
      color: "#ef4444",
      fontWeight: 600,
    }}
  >
    <span>🚪</span>
    Logout
  </button>
) : (
  <>
    <Link
      to="/signup"
      onClick={() => setOpen(false)}
      className={`mobile-link${
        currentPath === "/signup" ? " active" : ""
      }`}
    >
      <span>👤</span>
      Sign Up
    </Link>

    <Link
      to="/login"
      onClick={() => setOpen(false)}
      className={`mobile-link${
        currentPath === "/login" ? " active" : ""
      }`}
    >
      <span>🔐</span>
      Login
    </Link>
  </>
)}
         
        </div>
      )}

    </header>
  );
}
