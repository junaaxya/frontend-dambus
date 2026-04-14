import { useState } from "react";
import { C } from "./constants";
import logo from "./assets/img/logo.png"

export default function Navbar({ activePage, setPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { id: "beranda",   label: "BERANDA" },
    { id: "deteksi",   label: "DETEKSI IRAMA" },
    { id: "tentang",   label: "TENTANG KAMI" },
    { id: "galeri",    label: "GALERI" },
  ];

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 999,
      background: C.cream,
      borderBottom: `1px solid ${C.border}`,
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}>
      {/* Logo */}
      <button
        onClick={() => setPage("beranda")}
        style={{ display: "flex", alignItems: "center", background: "none", border: "none", padding: 0 }}
      >
      <img src={logo} alt="DambusVerse Logo" style={{
        height: 360, width: "auto",
        objectFit: "contain", display: "block",
        marginTop: 10,
      }} />
      </button>

        {/* Desktop nav */}
        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {links.map(l => (
            <button
              key={l.id}
              className={`nav-link${activePage === l.id ? " active" : ""}`}
              onClick={() => setPage(l.id)}
            >{l.label}</button>
          ))}
        </div>

      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{ background: "none", border: "none", fontSize: 22, color: C.brown }}
        className="mobile-menu-btn"
      >☰</button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div style={{ background: C.cream, borderTop: `1px solid ${C.border}`, padding: "12px 24px" }}>
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => { setPage(l.id); setMobileOpen(false); }}
              style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "10px 0", background: "none", border: "none",
                borderBottom: `1px solid ${C.border}`,
                fontSize: 13, fontWeight: 600, letterSpacing: .5, color: C.brown,
              }}
            >{l.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}
