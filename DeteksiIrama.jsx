import { useState, useRef } from "react";
import { C } from "./constants";
import Footer from "./Footer";

export default function DeteksiIrama({ setPage }) {
  // ── LOGIC STATES ──
  const [audioFile, setAudioFile] = useState(null); 
  const [fileName, setFileName] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isRecording, setIsRecording] = useState(false);

  // ── REFS ──
  const fileRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  // ── HANDLERS ──
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) {
      setFileName(f.name);
      setAudioFile(f);
    }
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) {
      setFileName(f.name);
      setAudioFile(f);
    }
  };

  const handleAnalyze = async () => {
    if (!audioFile) return alert("Silakan pilih atau rekam berkas terlebih dahulu");

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("audio", audioFile);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.status === "success") {
        setResult(data);
      } else {
        alert("Gagal menganalisis: " + (data.error || "Terjadi kesalahan"));
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Koneksi ke server gagal. Pastikan Flask (app.py) sudah berjalan di port 5000.");
    } finally {
      setLoading(false);
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      // STOP RECORDING
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    } else {
      // START RECORDING
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        chunksRef.current = [];

        recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
        recorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
          const file = new File([blob], "rekaman_langsung.wav", { type: 'audio/wav' });
          setAudioFile(file);
          setFileName("Hasil Rekaman.wav");
          stream.getTracks().forEach(track => track.stop()); // Matikan mic setelah rekam
        };

        recorder.start();
        setIsRecording(true);
      } catch (err) {
        alert("Gagal mengakses mikrofon: " + err.message);
      }
    }
  };

  return (
    <div>

{/* ── PAGE HEADER ── */}
<section style={{ background: C.dark, padding: "48px 24px 0" }}>
  <div style={{ maxWidth: 1100, margin: "0 auto" }}>

    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      fontSize: 11, fontWeight: 600, letterSpacing: 2,
      color: "rgba(255,255,255,.4)", marginBottom: 16,
    }}>
      — Teknologi AI &amp; Heritage
    </div>

    <h1 style={{
      fontFamily: "'Playfair Display',serif",
      fontSize: "clamp(24px,4vw,42px)", fontWeight: 800,
      color: "#fff", lineHeight: 1.2, marginBottom: 16,
    }}>
      Deteksi Irama <span style={{ color: C.gold }}>Dambus</span><br />
      secara Otomatis
    </h1>

    <p style={{ fontSize: 14, lineHeight: 1.8, color: "rgba(255,255,255,.55)", maxWidth: 420, marginBottom: 16 }}>
      Platform dokumentasi dan preservasi digital instrumen musik petik tradisional
      Dambus — warisan budaya Melayu Kepulauan Bangka Belitung yang telah berusia
      lebih dari empat abad, kini hadir dalam genggaman Anda.
    </p>

    {/* Breadcrumb */}
    <div className="breadcrumb" style={{ paddingBottom: 24 }}>
      <button
        onClick={() => setPage("beranda")}
        style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "rgba(255,255,255,.45)" }}
      >BERANDA</button>
      <span style={{ color: "rgba(255,255,255,.3)" }}>›</span>
      <span style={{ color: C.gold, fontWeight: 600 }}>DETEKSI IRAMA</span>
    </div>
  </div>
</section>

      {/* ── UPLOAD WIDGET ── */}
      <section style={{ padding: "40px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{
            background: "#fff",
            border: `1px solid ${C.border}`,
            borderRadius: 12,
            padding: "32px",
            boxShadow: "0 4px 24px rgba(0,0,0,.06)",
          }}>

            {/* Card header */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10, background: C.gold,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
              }}>🎵</div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: C.brown }}>Unggah Berkas Audio</h3>
                <p style={{ fontSize: 12, color: C.textMuted }}>
                  Seret &amp; lepaskan berkas audio atau klik area di bawah untuk memilih berkas dari perangkat Anda
                </p>
              </div>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current.click()}
              style={{
                border: `2px dashed ${dragOver ? C.gold : C.border}`,
                borderRadius: 8,
                background: dragOver ? "rgba(200,169,110,.05)" : C.bg,
                padding: "48px 24px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all .2s",
                marginBottom: 24,
              }}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".mp3,.wav,.ogg,.m4a,.flac"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />

              {/* Upload icon */}
              <div style={{
                width: 48, height: 48, margin: "0 auto 16px",
                background: "#fff", borderRadius: 10,
                border: `1.5px solid ${C.border}`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
              }}>⬆</div>

              {fileName ? (
                <p style={{ fontSize: 14, fontWeight: 600, color: C.brown }}>{fileName}</p>
              ) : (
                <>
                  <p style={{ fontSize: 14, fontWeight: 500, color: C.brown, marginBottom: 6 }}>
                    Seret &amp; Lepaskan Berkas Audio
                  </p>
                  <p style={{ fontSize: 12, color: C.textMuted, marginBottom: 14 }}>
                    atau klik untuk memilih berkas dari perangkat Anda
                  </p>
                </>
              )}

              {/* Format badges */}
              <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
                {["MP3","WAV","OGG","M4A","FLAC"].map(f => (
                  <span key={f} style={{
                    background: "#fff", border: `1px solid ${C.border}`,
                    borderRadius: 4, padding: "2px 10px",
                    fontSize: 11, fontWeight: 600, letterSpacing: .5, color: C.textMuted,
                  }}>{f}</span>
                ))}
              </div>
            </div>

            {/* Action row */}
            <div style={{
              display: "flex", gap: 16, justifyContent: "center",
              marginBottom: 16, flexWrap: "wrap",
            }}>
              <button
                className="btn-outline"
                onClick={() => fileRef.current.click()}
                style={{ flex: "1 1 160px", maxWidth: 240, justifyContent: "center" }}
              >
                ⬆ Unggah Berkas
              </button>

              <span style={{ alignSelf: "center", color: C.textMuted, fontSize: 13, fontWeight: 500 }}>
                ATAU
              </span>

              <button
                className="btn-outline"
                onClick={toggleRecording}
                style={{ 
                  flex: "1 1 160px", 
                  maxWidth: 240, 
                  justifyContent: "center",
                  color: isRecording ? "red" : "inherit",
                  borderColor: isRecording ? "red" : C.border
                }}
              >
                {isRecording ? "⏹ Berhenti Rekam" : "🎙 Rekam Audio Langsung"}
              </button>
            </div>

            <button
              className="btn-primary"
              onClick={handleAnalyze}
              disabled={loading || !audioFile || isRecording}
              style={{ 
                width: "100%", 
                justifyContent: "center", 
                padding: "14px",
                opacity: (loading || !audioFile || isRecording) ? 0.7 : 1,
                cursor: (loading || !audioFile || isRecording) ? "not-allowed" : "pointer"
              }}
            >
              {loading ? "⌛ Menganalisis..." : "🔍 Mulai Analisis Irama"}
            </button>

            {result && (
              <div style={{ 
                marginTop: 24, 
                padding: 20, 
                borderRadius: 8, 
                background: "#f9f6f0", 
                border: `1px solid ${C.gold}` 
              }}>
                <h4 style={{ color: C.brown, marginBottom: 8 }}>Hasil Deteksi:</h4>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.gold, marginBottom: 4 }}>
                  {result.irama}
                </div>
                <div style={{ fontSize: 14, color: C.textMuted }}>
                  Tingkat Keyakinan: <strong>{result.akurasi}%</strong>
                </div>
                
                <div style={{ marginTop: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: C.brown, marginBottom: 8 }}>Kandidat Lain:</p>
                  {result.top3.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                      <span>{item.irama}</span>
                      <span>{item.akurasi}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}