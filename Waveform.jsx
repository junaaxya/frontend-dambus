import { C } from "./constants";

export default function Waveform({ bars = 30, color = C.gold }) {
  const heights = Array.from({ length: bars }, (_, i) => {
    const x = i / bars;
    return 4
      + Math.abs(Math.sin(x * Math.PI * 3 + i * 0.7)) * 20
      + Math.abs(Math.sin(x * Math.PI * 7)) * 8;
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2, height: 32 }}>
      {heights.map((h, i) => (
        <div
          key={i}
          style={{ width: 2, height: h, background: color, borderRadius: 1, opacity: .75 }}
        />
      ))}
    </div>
  );
}
