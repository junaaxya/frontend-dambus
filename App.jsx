import { useState } from "react";
import { globalCss } from "./constants";
import Navbar       from "./Navbar";
import Beranda      from "./Beranda";
import DeteksiIrama from "./DeteksiIrama";
import TentangKami  from "./TentangKami";
import Galeri       from "./Galeri";

function PlaceholderPage({ title, setPage }) {
  return (
    <div style={{ textAlign: "center", padding: "100px 24px" }}>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, color: "#3D2B1A", marginBottom: 12 }}>
        {title}
      </h2>
      <p style={{ color: "#7A6552", marginBottom: 24 }}>Halaman ini sedang dalam pengembangan.</p>
      <button
        className="btn-primary"
        onClick={() => setPage("beranda")}
      >← Kembali ke Beranda</button>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("beranda");

  const renderPage = () => {
    switch (page) {
      case "beranda":    return <Beranda      setPage={setPage} />;
      case "deteksi":    return <DeteksiIrama setPage={setPage} />;
      case "tentang":    return <TentangKami  setPage={setPage} />;
      case "galeri":     return <Galeri       setPage={setPage} />;
      case "eksplorasi": return <PlaceholderPage title="Eksplorasi" setPage={setPage} />;
      default:           return <Beranda      setPage={setPage} />;
    }
  };

  return (
    <>
      <style>{globalCss}</style>
      <div style={{ minHeight: "100vh", background: "#F5F0E8" }}>
        <Navbar activePage={page} setPage={setPage} />
        <main>{renderPage()}</main>
      </div>
    </>
  );
}
