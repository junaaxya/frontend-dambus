import { C } from "./constants";
import Footer from "./Footer";
import foto1 from "./assets/img/zikri.png"
import foto2 from "./assets/img/haris.png"
import foto3 from "./assets/img/diwa.png"
import foto4 from "./assets/img/hendri.png"

export default function TentangKami({ setPage }) {
  return (
    <div>

{/* ── PAGE HEADER ── */}
<section style={{ background: C.dark, padding: "48px 24px 40px" }}>
  <div style={{ maxWidth: 1100, margin: "0 auto" }}>
    <div style={{
      fontSize: 11, fontWeight: 600, letterSpacing: 2,
      color: "rgba(255,255,255,.4)", marginBottom: 12,
    }}>
      — ARSITEKTUR &amp; VISI SISTEM
    </div>

    <h1 style={{
      fontFamily: "'Playfair Display',serif",
      fontSize: "clamp(24px,4vw,42px)", fontWeight: 800,
      color: "#fff", lineHeight: 1.15, marginBottom: 8,
    }}>
      TEKNOLOGI &amp; INOVASI<br />
      <span style={{ color: C.gold }}>DAMBUSVERSE</span>
    </h1>

    <p style={{ fontSize: 14, lineHeight: 1.8, color: "rgba(255,255,255,.55)", maxWidth: 640, marginBottom: 12 }}>
      Menguraikan pondasi ilmiah di balik platform digital Dambus — sebuah ekosistem
      kecerdasan yang dirancang untuk mengidentifikasi, mengklasifikasikan, dan
      melestarikan warisan nama Dambus melalui pendekatan komputasional yang sahih
      secara akademis.
    </p>

    <div className="breadcrumb">
      <button
        onClick={() => setPage("beranda")}
        style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "rgba(255,255,255,.45)" }}
      >BERANDA</button>
      <span style={{ color: "rgba(255,255,255,.3)" }}>›</span>
      <span style={{ color: C.gold, fontWeight: 600 }}>Tentang Kami</span>
    </div>
  </div>
</section>

      {/* ── FONDASI KEILMUAN ── */}
      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="grid-2">

            {/* ── Left: prose ── */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 3, height: 20, background: C.gold }} />
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.textMuted }}>
                  KEILMUAN &amp; RISET
                </span>
              </div>

              <h2 style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 24, fontWeight: 700, color: C.brown, marginBottom: 6,
              }}>Pondasi Keilmuan Platform</h2>
              <div style={{ width: 40, height: 2, background: C.gold, marginBottom: 16 }} />

              <p style={{ fontSize: 13.5, lineHeight: 1.85, color: C.textMuted, marginBottom: 16 }}>
                DambusVerse berdiri di persimpangan dua domain keilmuan, yaitu ethnomusicologi 
                komputasional dan kecerdasan buatan berbasis analisis audio, sebagai respons 
                terhadap keterbatasan dokumentasi digital pada musik tradisional, khususnya instrumen 
                petik Dambus. Berbeda dari pendekatan konvensional yang mengandalkan notasi tertulis, 
                dokumentasi audio pasif, dan deskripsi etnografis, platform ini mengadopsi paradigma 
                komputatif yang mampu mengekstraksi, merepresentasikan, dan mengklasifikasikan 
                karakteristik audio secara kuantitatif dan terstruktur. Dalam implementasinya, sistem 
                memanfaatkan representasi spektral berupa log-Mel spectrogram untuk mentransformasikan 
                sinyal audio mentah ke domain frekuensi-waktu yang lebih informatif, yang kemudian 
                diproses menggunakan arsitektur Convolutional Neural Network (CNN) guna mempelajari 
                pola irama, timbre, dan struktur musikal khas pada setiap jenis lagu Dambus.
              </p>

              <p style={{ fontSize: 13.5, lineHeight: 1.85, color: C.textMuted, marginBottom: 20 }}>
                Untuk meningkatkan kualitas pembelajaran, dilakukan segmentasi audio secara 
                sistematis dengan menghilangkan bagian awal dan akhir lagu serta mengambil potongan 
                acak berdurasi 6–10 detik, sehingga memperkaya jumlah data sekaligus menjaga variasi 
                temporal. Selain itu, pembagian dataset berbasis sumber lagu diterapkan untuk 
                mencegah data leakage, memastikan model benar-benar belajar melakukan generalisasi, 
                bukan sekadar menghafal rekaman. Proses pelatihan juga diperkuat melalui teknik 
                augmentasi data, normalisasi fitur, dan penyeimbangan distribusi kelas guna 
                mengurangi bias serta meningkatkan stabilitas model. Dengan pendekatan ini, 
                DambusVerse tidak hanya berfungsi sebagai sistem klasifikasi, tetapi juga sebagai 
                kerangka kerja ilmiah yang mendukung dokumentasi musik tradisional secara terukur, 
                adaptif, dan dapat direproduksi, sekaligus menghadirkan paradigma baru dalam 
                pelestarian musik melalui transformasi dari arsip statis menjadi sistem cerdas 
                yang mampu memahami dan merepresentasikan identitas musikal secara digital.
              </p>

              {/* DSP subsection */}
              <div style={{ borderLeft: `3px solid ${C.gold}`, paddingLeft: 16, marginBottom: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: C.brown, marginBottom: 6 }}>
                  Pemrosesan Sinyal Digital
                </h3>
                <p style={{ fontSize: 12, lineHeight: 1.7, color: C.textMuted }}>
                  Digital Signal Processing: Mengubah Suara menjadi Pengetahuan Terstruktur.
                  Tahap pertama dan paling fundamental dalam pipeline DambusVerse adalah proses
                  DSP — mengubah gelombang analog dari instrumen Dambus menjadi representasi
                  matematis yang dapat diproses secara komputasional. Sinyal audio mentah
                  diasampling pada frekuensi 44.100 Hz, menghasilkan 44.100 sampel per detik.
                </p>
              </div>

              {/* Quote */}
              <div style={{
                background: C.bg, borderLeft: `4px solid ${C.gold}`,
                borderRadius: "0 8px 8px 0", padding: "16px 20px",
                marginBottom: 20, fontStyle: "italic",
              }}>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: C.brown }}>
                  "Mel-Spectrogram bukan sekadar representasi data — ia adalah fingerprint
                  akustik dari setiap pola irama, sebuah peta kognitif yang memungkinkan
                  mesin seolah 'mendengarkan' dan 'memahami' musik dengan pemahaman
                  konteks dan semantik."
                </p>
              </div>

              {/* CNN subsection */}
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <div style={{ width: 3, height: 20, background: C.gold, marginTop: 3, flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: C.brown, marginBottom: 6 }}>
                    Arsitektur Deep Learning
                  </h3>
                  <p style={{ fontSize: 12, lineHeight: 1.7, color: C.textMuted }}>
                    Convolutional Neural Network untuk Klasifikasi Pola Irama. Inti
                    komputasional DambusVerse adalah sebuah arsitektur CNN yang dioptimalkan
                    secara khusus untuk mengklasifikasikan pola irama tradisional. Platform
                    ini menggunakan fungsi aktivasi Softmax yang menghasilkan distribusi
                    probabilitas atas 10 kelas pola irama secara stokastik.
                  </p>
                </div>
              </div>
            </div>

            {/* ── Right: spec cards ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Model Spec */}
              <div style={{ background: C.cream, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <span style={{ fontSize: 18 }}>⚙</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.brown }}>Spesifikasi Model</div>
                    <div style={{ fontSize: 10, color: C.textMuted }}>DambusNet v2.3 · Production</div>
                  </div>
                </div>
                {[
                  ["Arsitektur",       "CNN + PANNs"],
                  ["Input Shape",      "128 × 128 × 1"],
                  ["Total Parameter",  "4.2M (quantized)"],
                  ["Output Kelas",     "17 Pola Irama"],
                  ["Akurasi Validasi", "94.7%"],
                  ["Latensi Inferensi","<800 ms"],
                ].map(([k, v]) => (
                  <div key={k} style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "6px 0", borderBottom: `1px solid ${C.border}`, fontSize: 12,
                  }}>
                    <span style={{ color: C.textMuted }}>{k}</span>
                    <span style={{ fontWeight: 600, color: C.brown, textAlign: "right", maxWidth: 180 }}>{v}</span>
                  </div>
                ))}
              </div>

              {/* DSP Params */}
              <div style={{ background: C.cream, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 18 }}>📊</span>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.brown }}>Parameter DSP</div>
                </div>
                {[
                  ["Sample Rate",   "44.100 Hz"],
                  ["FFT Window",    "2048 samples"],
                  ["Hop Length",    "512 Samples"],
                  ["Mel Filterbank","128 Kanal"],
                  ["Freq. Min",     "20 Hz"],
                  ["Freq. Maks",    "—"],
                ].map(([k, v]) => (
                  <div key={k} style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "5px 0", borderBottom: `1px solid ${C.border}`, fontSize: 12,
                  }}>
                    <span style={{ color: C.textMuted }}>{k}</span>
                    <span style={{ fontWeight: 600, color: C.brown }}>{v}</span>
                  </div>
                ))}
              </div>

              {/* Dataset */}
              <div style={{ background: C.dark, borderRadius: 10, padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 18 }}>🗂</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>Dataset Pelatihan</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,.45)" }}>Komunitas Dambus Bangka Belitung</div>
                  </div>
                </div>
                {[
                  ["Total Sample",  "847 Rekaman"],
                  ["Durasi Total",  "±38 Jam Audio"],
                  ["Augmentasi",    "SpecAugment x4"],
                  ["Split Latih/Uji","80%/20%"],
                  ["Framework",     "TensorFlow 2.x"],
                ].map(([k, v]) => (
                  <div key={k} style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,.1)", fontSize: 12,
                  }}>
                    <span style={{ color: "rgba(255,255,255,.5)" }}>{k}</span>
                    <span style={{ fontWeight: 600, color: C.goldLight }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIGA PILAR ── */}
      <section style={{ padding: "60px 24px", background: C.bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 26, fontWeight: 700, color: C.brown,
            marginBottom: 32, textAlign: "center",
          }}>
            Tiga Pilar Teknis DambusVerse
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
            {[
              { num: "01", icon: "🔊", title: "DSP & Ekstraksi Fitur",
                items: [
                  "Mel-filterbank 128 kanal (range Angkot 20–40 kHz)",
                  "Mel-filterbank 128 kanal",
                  "Noise Gate & Pre-emphasis Filter",
                ] },
              { num: "02", icon: "🧠", title: "Arsitektur CNN–PANNs",
                items: [
                  "3× 34-BiLSTM (256 unit/direction)",
                  "Dropout 0.3 untuk optimasi model",
                  "Softmax 10-kelas Output Layer",
                ] },
              { num: "03", icon: "⚡", title: "Backend Flask",
                items: [
                  "RESTful JSON API yang menerima stream audio",
                  "Menerima input audio file inferensi secara real-time",
                  "Model Quantization NTE",
                ] },
            ].map(p => (
              <div key={p.num} style={{
                background: "#fff", border: `1px solid ${C.border}`,
                borderRadius: 10, padding: 20,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8, background: C.bg,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, border: `1px solid ${C.border}`,
                  }}>{p.icon}</div>
                  <div>
                    <div style={{ fontSize: 10, color: C.gold, fontWeight: 700, letterSpacing: 1 }}>{p.num}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.brown }}>{p.title}</div>
                  </div>
                </div>
                {p.items.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 12, color: C.textMuted }}>
                    <span style={{ color: C.gold, flexShrink: 0 }}>•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIM ── */}
      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-label">SUMBER DAYA MANUSIA</div>
          <h2 style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 26, fontWeight: 700, color: C.brown, marginBottom: 8,
          }}>Tim Pengembang DambusVerse</h2>
          <p style={{ fontSize: 14, color: C.textMuted, marginBottom: 32, maxWidth: 600, lineHeight: 1.7 }}>
            Sebuah tim multidisiplin yang menyatukan keahlian dalam domain machine learning,
            pelayanan pengarsipan data, dan penelitian etnomusikal komputasional untuk
            mewujudkan visi DambusVerse.
          </p>

<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 24 }}>
  
  {/* 3 anggota pertama pakai map */}
  {[
    { foto: foto1, nama: "Zikri Wahyuzi, S.T., M.Kom.", peran: "Pembimbing / Supervisor" },
    { foto: foto2, nama: "Haris Azhari Ramadhan",        peran: "Ketua Tim" },
    { foto: foto3, nama: "Diwa Mulki",                   peran: "Anggota Tim" },
  ].map(t => (
    <div key={t.nama} style={{ textAlign: "center" }}>
      <div style={{
        width: 120, height: 120, borderRadius: "50%",
        margin: "0 auto 12px",
        border: `2px solid ${C.border}`,
        overflow: "hidden",
      }}>
        <img src={t.foto} alt={t.nama} style={{
          width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center top",
          display: "block"
        }} />
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: C.brown, marginBottom: 4 }}>{t.nama}</div>
      <div style={{ fontSize: 12, color: C.textMuted }}>{t.peran}</div>
    </div>
  ))}

  {/* Hendri — ukuran custom */}
  <div style={{ textAlign: "center" }}>
    <div style={{
      width: 120, height: 120, borderRadius: "50%",
      margin: "0 auto 12px",
      border: `2px solid ${C.border}`,
      overflow: "hidden",
    }}>
      <img src={foto4} alt="Hendri" style={{
        width: "150%",        // ← perbesar/perkecil foto (naikan = lebih besar)
        height: "140%",       // ← sama dengan width
        objectFit: "cover",
        objectPosition: "center top",
        marginLeft: "-27%",   // ← geser kiri (+) atau kanan (-)
        marginTop: "-36%",    // ← geser atas (+) atau bawah (-)
        display: "block"
      }} />
    </div>
    <div style={{ fontSize: 14, fontWeight: 600, color: C.brown, marginBottom: 4 }}>Hendri</div>
    <div style={{ fontSize: 12, color: C.textMuted }}>Anggota Tim</div>
  </div>

</div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}
