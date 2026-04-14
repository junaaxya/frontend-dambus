import { C } from "./constants";
import logo from "./assets/img/logo.png"
import logo1 from "./assets/img/logo1.png"
import logo2 from "./assets/img/logo2.png"
import logo3 from "./assets/img/logo3.png"

export default function Footer({ setPage }) {
  return (
    <footer style={{
      background: C.brown, color: "rgba(255,255,255,.85)",
      padding: "60px 0 30px", marginTop: 80,
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 40, marginBottom: 40,
        }}>

        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,.6)", marginBottom: 20 }}>
            Platform digital preservasi dan dokumentasi instrumen Dambus — warisan budaya Melayu Kepulauan Bangka Belitung yang dikembangkan oleh Universitas Muhammadiyah Bangka Belitung.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["UNMUH BABEL", "ILMU KOMPUTER","LABKOM"].map(s => (
              <div key={s} style={{
                background: "rgba(255,255,255,.1)", borderRadius: 4,
                padding: "4px 10px", fontSize: 10, fontWeight: 600,
                letterSpacing: 1, color: "rgba(255,255,255,.5)",
              }}>{s}</div>
            ))}
          </div>

          {/* ── Logo partner ── */}
          <div style={{ display: "flex", alignItems: "center", marginTop: 16 }}>
            <img src={logo1} alt="logo UNMUH" style={{
              height: 70, width: "auto", objectFit: "contain", opacity: 0.8,
            }} />
            <img src={logo2} alt="logo Ilmu Komputer" style={{
              height: 90, width: "auto", objectFit: "contain", opacity: 0.8, marginLeft : 50,
            }} />
            <img src={logo3} alt="logo Labkom" style={{
              height: 150, width: "auto", objectFit: "contain", opacity: 0.8, marginLeft : 1,
            }} />
          </div>
        </div>

          {/* Navigasi */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 16, letterSpacing: .5 }}>
              Navigasi
            </h4>
            {[
              { label: "Beranda",      id: "beranda" },
              { label: "Deteksi Irama",id: "deteksi" },
              { label: "Tentang Kami", id: "tentang" },
              { label: "Galeri",       id: "galeri"  },
            ].map(l => (
              <div key={l.id} style={{ marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: C.gold, fontSize: 12 }}>›</span>
                <button
                  onClick={() => setPage(l.id)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    fontSize: 13, color: "rgba(255,255,255,.7)",
                  }}
                >{l.label}</button>
              </div>
            ))}
          </div>

          {/* Kontak */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 16, letterSpacing: .5 }}>
              Kontak Kami
            </h4>
            {[
              { icon: "📍", text: "Universitas Muhammadiyah Bangka Belitung\nJl. K.H. Ahmad Dahlan, Kel. Merdeka, Kec. Pangkalbalam,\nPangkalpinang 33684, Kepulauan Bangka Belitung, Indonesia" },
              { icon: "✉️", text: "labkom@unmuhbabel.ac.id" },
              { icon: "📞", text: "0821-7122-2017" },
              { icon: "🌐", text: "https://lab-ilkom.my.id/" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 12, marginTop: 2 }}>{c.icon}</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,.6)", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                  {c.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 20, textAlign: "center" }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,.35)" }}>
            © 2026 DambusVerse — Universitas Muhammadiyah Bangka Belitung. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}