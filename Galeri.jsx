import { C, IRAMA_DATA } from "./constants";
import { useState, useRef } from "react";
import Footer from "./Footer";
import Waveform from "./Waveform";
import sound1 from "./assets/sound/abu_Sama.mp3"
import sound2 from "./assets/sound/ayun_kecupus_setinggi_bawang.mp3"
import sound3 from "./assets/sound/burung_pucung.mp3"
import sound4 from "./assets/sound/dambus_ayun_anak.mp3"
import sound5 from "./assets/sound/gemuruh_ombak_tanah_merah_batang_mengkuang.mp3"
import sound6 from "./assets/sound/petik_dambus_awal_nyapa_didepan.mp3"
import sound7 from "./assets/sound/senandung_rindu.mp3"
import sound8 from "./assets/sound/serimbang_burung.mp3"
import sound9 from "./assets/sound/sirep_malem.mp3"
import sound10 from "./assets/sound/tari_kedidi.mp3"
import sound11 from "./assets/sound/aliyun.mp3"
import sound12 from "./assets/sound/altu.mp3"
import sound13 from "./assets/sound/iding-iding.mp3"
import sound14 from "./assets/sound/mak_genjol.mp3"
import sound15 from "./assets/sound/mak_inang.mp3"
import sound16 from "./assets/sound/ngayun_anak.mp3"
import sound17 from "./assets/sound/timang_burung_pucay.mp3"

const SOUND_MAP = {
  "Abu Samah": sound1,
  "Ayun Kecupus": sound2,
  "Burung Pucung": sound3,
  "Dambus Ayun Anak": sound4,
  "Abu Gemuruh Ombak": sound5,
  "Petik Dambus Awal": sound6,
  "Senandung Rindu": sound7,
  "Serimbang Burung": sound8,
  "Sirep Malem": sound9,
  "Tari Kedidi": sound10,
  "Aliyun": sound11,
  "Altu": sound12,
  "Iding-Iding": sound13,
  "Mak Genjol": sound14,
  "Mak Inang": sound15,
  "Ngayun Anak": sound16,
  "Timang Burung Pucay": sound17,
};

const FILTER_TABS = ["Semua Irama", "Irama Pesisir", "Irama Upacara", "Irama Tari"];

export default function Galeri({ setPage }) {
  const [activeTab, setActiveTab] = useState("Semua Irama");
  const [playing, setPlaying] = useState(null);
  const audioRef = useRef(null);  // ✅ fix: pakai useRef bukan { current: null }

  const handlePlay = (title) => {  // ✅ fix: dipindah ke dalam komponen
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (playing === title) {
      setPlaying(null);
      return;
    }
    const audio = new Audio(SOUND_MAP[title]);
    audioRef.current = audio;
    audio.play();
    setPlaying(title);
    audio.onended = () => setPlaying(null);
  };

  const filtered =
    activeTab === "Semua Irama"
      ? IRAMA_DATA
      : IRAMA_DATA.filter((i) => i.tag === activeTab);

  return (
    <div>

      {/* ── PAGE HEADER (dark) ── */}
      <section style={{ background: C.dark, padding: "48px 24px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          <div style={{
            fontSize: 11, fontWeight: 600, letterSpacing: 2,
            color: "rgba(255,255,255,.4)", marginBottom: 12,
          }}>
            — PRESERVASI AUDIO &amp; DOKUMENTASI
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(24px,4vw,40px)", fontWeight: 800,
            color: "#fff", marginBottom: 4,
          }}>Arsip Digital</h1>

          <h2 style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(20px,3vw,32px)", fontWeight: 700,
            color: C.gold, marginBottom: 16,
          }}>Irama Dambus</h2>

          <p style={{
            fontSize: 13, lineHeight: 1.8,
            color: "rgba(255,255,255,.55)", maxWidth: 480, marginBottom: 32,
          }}>
            Koleksi rekaman audio tradisional Dambus yang dikurasi secara sistematis sebagai
            upaya preservasi warisan musikal Melayu Bangka Belitung. Setiap entri disertai
            tinjauan historis akademis dari sumber etnomusikal primer dan penelitian lapangan.
          </p>

          {/* Stats */}
          <div style={{
            display: "flex", gap: 40, flexWrap: "wrap",
            paddingBottom: 24, borderBottom: "1px solid rgba(255,255,255,.1)",
          }}>
            {[
              ["10",   "POLA IRAMA\nTERAKSIPKAN"],
              ["44.1", "KHZ STANDAR\nKUALITAS REKAMAN"],
              ["XVII", "ABAD AKAR\nHISTORIS INSTRUMEN"],
            ].map(([n, l]) => (
              <div key={l}>
                <div style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 28, fontWeight: 700, color: C.gold,
                }}>{n}</div>
                <div style={{
                  fontSize: 9, fontWeight: 600, letterSpacing: 1.5,
                  color: "rgba(255,255,255,.35)", marginTop: 2,
                  whiteSpace: "pre-line", lineHeight: 1.6,
                }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Breadcrumb */}
          <div className="breadcrumb" style={{ marginTop: 16 }}>
            <button
              onClick={() => setPage("beranda")}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "rgba(255,255,255,.45)" }}
            >BERANDA</button>
            <span style={{ color: "rgba(255,255,255,.3)" }}>›</span>
            <span style={{ color: C.gold, fontWeight: 600 }}>Galeri</span>
          </div>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <div style={{
        background: C.bg, borderBottom: `1px solid ${C.border}`,
        position: "sticky", top: 64, zIndex: 10,
      }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto", padding: "0 24px",
          display: "flex", gap: 0, overflowX: "auto",
        }}>
          {FILTER_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "12px 18px", fontSize: 13, fontWeight: 500,
                color: activeTab === tab ? C.brown : C.textMuted,
                borderBottom: activeTab === tab ? `2px solid ${C.gold}` : "2px solid transparent",
                transition: "all .2s", whiteSpace: "nowrap",
              }}
            >{tab}</button>
          ))}
        </div>
      </div>

      {/* ── CARDS GRID ── */}
      <section style={{ padding: "40px 24px", background: C.bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 24,
          }}>
            {filtered.map(item => (
              <div key={item.num} className="card-dark">

                {/* Number + icon row */}
                <div style={{
                  padding: "14px 16px 8px",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  <span style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 28, fontWeight: 700, color: C.gold, opacity: .6, lineHeight: 1,
                  }}>{item.num}</span>
                  <span style={{ fontSize: 16, opacity: .25, color: "#fff" }}>⊕</span>
                </div>

                {/* Waveform bar */}
                <div style={{ padding: "0 16px 12px" }}>
                  <div style={{
                    height: 36, background: "rgba(255,255,255,.05)",
                    borderRadius: 4, overflow: "hidden",
                    display: "flex", alignItems: "center", padding: "0 6px",
                  }}>
                    <Waveform bars={40} color={C.gold} />
                  </div>
                </div>

                {/* Title + description */}
                <div style={{ padding: "0 16px 16px" }}>
                  <h3 style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 8,
                  }}>{item.title}</h3>
                  <p style={{
                    fontSize: 12, lineHeight: 1.75,
                    color: "rgba(255,255,255,.5)", marginBottom: 14,
                  }}>
                    {item.desc.length > 180 ? item.desc.slice(0, 180) + "…" : item.desc}
                  </p>

                  {/* Mini audio player */}
                  <div style={{
                    background: "rgba(255,255,255,.04)",
                    border: "1px solid rgba(255,255,255,.08)",
                    borderRadius: 6, padding: "8px 12px",
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <button
                      onClick={() => handlePlay(item.title)}
                      style={{
                        width: 28, height: 28, borderRadius: "50%",
                        background: C.gold, border: "none",
                        color: C.brown, fontSize: 10, fontWeight: "bold", flexShrink: 0,
                        cursor: "pointer",
                      }}
                    >
                      {playing === item.title ? "⏸" : "▶"}
                    </button>
                    <Waveform bars={25} color="rgba(200,169,110,.45)" />
                    <span style={{
                      fontSize: 11, color: "rgba(255,255,255,.25)",
                      marginLeft: "auto", flexShrink: 0,
                    }}>0:00</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Catatan kuratorial */}
          <div style={{
            marginTop: 48, background: C.cream,
            border: `1px solid ${C.border}`, borderRadius: 8, padding: 24,
          }}>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: C.brown, marginBottom: 12 }}>
              Catatan Kuratorial &amp; Metodologi Arsip
            </h4>
            <p style={{ fontSize: 12, lineHeight: 1.8, color: C.textMuted }}>
              Seluruh rekaman audio dalam arsip ini diproses melalui empat pengujian data
              lapangan yang dilakukan secara langsung di wilayah Kepulauan Bangka Belitung.
              Setiap rekaman divalidasi oleh panel etnomusikal profesional dengan standar
              perekaman frekuensi 44kHz ± 24-bit, untuk memastikan fidelitas akustik yang
              optimal bagi keperluan analisis komputasional. Proses irama ini bertujuan
              memproses setiap entri audio bersumber dari DNUT sebagai format arsip primer
              dan HFS S3 sebagai format arsip sekunder dambus digital.
            </p>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}