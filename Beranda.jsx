import { C } from "./constants";
import Footer from "./Footer";
import fotoDambus from "./assets/img/dambus1.jpg"
import fotoKoleksi from "./assets/img/dambus2.jpg"
import dambus1 from "./assets/img/dambus3.jpg"
import dambus2 from "./assets/img/dambus4.jpg"
import dambus3 from "./assets/img/dambus5.jpg"
import fotoKiri1 from "./assets/img/dambus6.jpg"
import fotoKiri2 from "./assets/img/dambus7.jpg"
import fotoKiri3 from "./assets/img/dambus8.jpg"
import dambusModel from "./assets/img/dambus.glb"

export default function Beranda({ setPage }) {
  return (
    <div>

      {/* ── HERO ── */}
      <section style={{ background: C.dark, padding: "60px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            className="hero-split"
            style={{ display: "flex", gap: 48, alignItems: "center" }}
          >
            {/* Left */}
            <div style={{ flex: "0 0 480px", maxWidth: "100%" }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 10,
                fontSize: 11, fontWeight: 600, letterSpacing: 2,
                color: "rgba(255,255,255,.45)", marginBottom: 20,
              }}>
                <span style={{ display: "block", width: 32, height: 1.5, background: C.gold }} />
                WARISAN MUSIK MELAYU BANGKA BELITUNG
              </div>

              <h1 style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(28px,4vw,48px)", fontWeight: 800,
                lineHeight: 1.15, color: "#fff", marginBottom: 20,
              }}>
                WELCOME TO THE<br />
                <span style={{ color: C.gold }}>HOUSE OF DAMBUS</span>
              </h1>

              <p style={{
                fontSize: 14, lineHeight: 1.8,
                color: "rgba(255,255,255,.65)", marginBottom: 32, maxWidth: 420,
              }}>
                Platform dokumentasi dan preservasi digital instrumen musik petik tradisional
                Dambus — warisan budaya Melayu Kepulauan Bangka Belitung yang telah berusia
                lebih dari empat abad, kini hadir dalam genggaman Anda.
              </p>

              <button className="btn-primary" onClick={() => setPage("tentang")}>
                PELAJARI LEBIH LANJUT →
              </button>

              {/* Stats row */}
              <div style={{
                display: "flex", gap: 32, marginTop: 40,
                paddingTop: 32, borderTop: "1px solid rgba(255,255,255,.1)",
                flexWrap: "wrap",
              }}>
                {[["XVII","ABAD WARISAN"],["4+","TIPE INSTRUMEN"],["∞","NILAI BUDAYA"]].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: C.gold }}>{n}</div>
                    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "rgba(255,255,255,.4)", marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — 3D Model */}
            <div style={{ flex: 1, minHeight: 100 }}>
<model-viewer
  src={dambusModel}
  alt="3D Model Instrumen Dambus"
  auto-rotate
  camera-controls
  auto-rotate-delay="0"
  camera-orbit="0deg 80deg 5m"
  camera-target="0m -0.3m 0m"
  field-of-view="25deg"
  bounds="tight"
  style={{
    width: "100%",
    height: "600px",
    background: "transparent",
    "--progress-bar-color": "transparent",
  }}
/>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEJARAH & FILOSOFI ── */}
      <section style={{ padding: "80px 24px", background: C.bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-label">KAJIAN HISTORIS &amp; BUDAYA</div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 56, alignItems: "start" }}
            className="grid-2"
          >
            {/* Left */}
            <div>
              <h2 style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(22px,3vw,34px)", fontWeight: 700,
                lineHeight: 1.25, color: C.brown, marginBottom: 16,
              }}>
                Sejarah &amp; Filosofi<br />Intrusmen Dambus
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: C.textMuted, marginBottom: 24 }}>
                Sebuah telaah akademis mengenai asal-usul, perkembangan, dan kedudukan
                instrumen Dambus sebagai identitas kultural masyarakat Melayu Kepulauan Bangka Belitung.
              </p>

              {/* Instrument image */}
              <div style={{ 
                borderRadius: 8, 
                overflow: "hidden", 
                border: `2px solid ${C.gold}`,
                background: C.cream,
                height: 550, // pindahin height ke sini
              }}>
              <img
                src={fotoKoleksi}
                alt="Koleksi Instrumen"
                style={{ 
                  width: "100%", 
                  height: "100%", 
                  objectFit: "cover", // 🔥 ganti ini
                  display: "block",
                }}
              />
              </div>
            </div>

            {/* Right */}
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: C.brown, marginBottom: 8 }}>
                Dokumentasi Visual Instrumen
              </h3>
              <p style={{ fontSize: 13, color: C.textMuted, marginBottom: 16, lineHeight: 1.6 }}>
                Representasi morfologis Dambus dari berbagai sudut pandang: tampak depan,
                detail ukiran, serta resonator labu kayu yang menjadi penanda organologis utama instrumen ini.
              </p>

              {/* 3 image thumbnails */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 24 }}>
                {[dambus1, dambus2, dambus3].map((src, i) => (
                  <img key={i} src={src} alt={`Dambus ${i+1}`} style={{
                    width: "100%", height: 100, objectFit: "cover", borderRadius: 6, display: "block"
                  }} />
                ))}
              </div>

              {/* 3 info cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { num: "01", title: "Asal-Usul & Genealogi Historis",
                    desc: "Dambus berakar pada tradisi musik petik Arab-Yaman (qanbūs) yang masuk melalui jalur maritim Selat Bangka sejak abad ke-XVII. Akulturasi organis dengan budaya Melayu pesisir melahirkan instrumen yang khas dan autentik." },
                  { num: "02", title: "Fungsi Sosial & Ritual Adat",
                    desc: "Dalam tata kehidupan masyarakat Bangka Belitung, Dambus berfungsi sebagai wahana ritual, pengiring syair adat, dan medium kesenian lokal dalam upacara perkawinan serta prosesi keagamaan komunal." },
                  { num: "03", title: "Morfologi & Konstruksi Instrumen",
                    desc: "Resonator Kayu Tembesu (Fagraea fragrans), senar logam tradisional, serta ukiran kepala rusa pada pegboard merupakan penanda organologis yang membedakan Dambus dari instrumen sejenis di Nusantara." },
                ].map(c => (
                  <div key={c.num} style={{
                    background: C.cream, border: `1px solid ${C.border}`,
                    borderRadius: 8, padding: "16px 18px",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: C.gold }}>{c.num}</span>
                      <h4 style={{ fontSize: 14, fontWeight: 600, color: C.brown }}>{c.title}</h4>
                    </div>
                    <p style={{ fontSize: 13, lineHeight: 1.7, color: C.textMuted, marginBottom: 10 }}>{c.desc}</p>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.gold, letterSpacing: .5 }}>BACA SELENGKAPNYA →</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FILOSOFI ── */}
      <section style={{ padding: "60px 24px", background: C.cream }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(20px,3vw,32px)", fontWeight: 700,
            color: C.brown, marginBottom: 40,
          }}>
            Filosofi Dambus sebagai<br />Cermin Jiwa Melayu
          </h2>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gap: 32, alignItems: "start" }}
            className="grid-3"
          >
            {/* Left images */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[fotoKiri1, fotoKiri2, fotoKiri3].map((src, i) => (
                <img key={i} src={src} alt={`Dambus ${i+1}`} style={{
                  width: "100%", height: 160, objectFit: "cover",
                  borderRadius: 8, display: "block"
                }} />
              ))}
            </div>

            {/* Center cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: "⏱", title: "Asal-Usul & Genealogi Historis",
                  desc: "Ukiran kepala rusa pada pegboard Dambus bukan sekadar ornamentasi estetis; ia merupakan representasi filosofis dari kelembutan, ketangkasan, dan keseimbangan antara manusia dengan alam semesta dalam pandangan dunia Melayu Bangka Belitung." },
                { icon: "🏠", title: "Material Sakral & Lutheri Tradisional",
                  desc: "Pemilihan Kayu Tembesu sebagai bahan badan instrumen bukan semata pertimbangan akustik. Kayu ini memiliki nilai kesakralan dalam kepercayaan masyarakat adat Bangka — sebuah dimensi spiritual yang melekat erat pada setiap tahapan proses pembuatan." },
                { icon: "👤", title: "Penggambus sebagai Penjaga Memori Kolektif",
                  desc: "Para pemain Dambus (penggambus) menduduki peran sosial yang melampaui sekadar pemusik. Mereka adalah narator sejarah lisan, pewaris identitas komunal, dan penjaga kearifan tradisional yang hidup dan bernafas dalam komunitas." },
              ].map(c => (
                <div key={c.title} style={{
                  background: "#fff", border: `1px solid ${C.border}`,
                  borderRadius: 8, padding: 16,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{
                      width: 32, height: 32, background: C.bg, borderRadius: 6,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                    }}>{c.icon}</div>
                    <h4 style={{ fontSize: 13, fontWeight: 600, color: C.brown }}>{c.title}</h4>
                  </div>
                  <p style={{ fontSize: 12, lineHeight: 1.7, color: C.textMuted }}>{c.desc}</p>
                </div>
              ))}
            </div>

              {/* Right — foto */}
              <div style={{
                borderRadius: 8, overflow: "hidden",
                height: 500,
              }}>
                <img
                  src={fotoDambus}
                  alt="Dambus"
                  style={{
                    width: "100%", height: "100%",
                    objectFit: "cover", display: "block",
                  }}
                />
              </div>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}
