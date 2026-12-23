import { DISHES, plain } from "../data";

// Struk properti dengan restoran fiktif. Ukurannya tetap supaya posisi tiap
// baris bisa dipakai sebagai titik awal animasi.
export const RECEIPT_W = 640;
export const RECEIPT_H = 960;
export const LINE_H = 46;
export const FIRST_LINE_Y = 232;

type Line = { l: string; r: string; q?: number; dish?: number };

const LINES: Line[] = DISHES.flatMap((d, i) => {
  const main = {
    q: d.qty,
    l: d.name,
    r: plain(d.total + d.off),
    dish: i,
  };
  return d.off ? [main, { l: "HEMAT", r: "-" + plain(d.off) }] : [main];
});

// Posisi tengah (y) setiap menu di atas kertas struk.
export const DISH_Y = DISHES.map(
  (_, i) =>
    FIRST_LINE_Y + LINES.findIndex((l) => l.dish === i) * LINE_H + LINE_H / 2,
);

const teeth = Array.from({ length: 21 }, (_, i) => {
  const x = (i / 20) * RECEIPT_W;
  return `${x}px ${i % 2 ? RECEIPT_H - 16 : RECEIPT_H}px`;
})
  .reverse()
  .join(",");

const Row: React.FC<{ line: Line; bold?: boolean; big?: boolean }> = ({
  line,
  bold,
  big,
}) => (
  <div
    style={{
      display: "flex",
      height: big ? 60 : LINE_H,
      alignItems: "center",
      fontWeight: bold ? 700 : 400,
      fontSize: big ? 38 : 28,
    }}
  >
    {line.q ? <span style={{ width: 40 }}>{line.q}</span> : null}
    <span style={{ flex: 1, paddingLeft: line.l === "HEMAT" ? 40 : 0 }}>
      {line.l}
    </span>
    <span>{line.r}</span>
  </div>
);

const Dash = () => (
  <div style={{ borderTop: "3px dashed #8d8a85", margin: "10px 0" }} />
);

export const Receipt: React.FC = () => (
  <div
    style={{
      position: "relative",
      width: RECEIPT_W,
      height: RECEIPT_H,
      background: "linear-gradient(180deg,#fffefb,#f8f5ef)",
      clipPath: `polygon(0 0, ${RECEIPT_W}px 0, ${teeth})`,
      color: "#1d1c1a",
      fontFamily: "Consolas, 'Courier New', monospace",
      padding: "44px 48px",
      boxSizing: "border-box",
    }}
  >
    <div style={{ textAlign: "center", height: 178, lineHeight: 1.35 }}>
      <div style={{ fontSize: 40, fontWeight: 700 }}>WARUNG MEJA EMPAT</div>
      <div style={{ fontSize: 26 }}>Jl. Contoh No. 4</div>
      <div style={{ fontSize: 26 }}>Meja 7</div>
      <Dash />
    </div>
    <div
      style={{ position: "absolute", left: 48, right: 48, top: FIRST_LINE_Y }}
    >
      {LINES.map((l) => (
        <Row key={l.l} line={l} />
      ))}
      <Dash />
      <Row line={{ l: "Subtotal", r: "345.000" }} />
      <Row line={{ l: "Diskon", r: "-25.000" }} />
      <Row line={{ l: "Service 5%", r: "16.000" }} />
      <Row line={{ l: "PB1 10%", r: "33.600" }} />
      <Dash />
      <Row line={{ l: "TOTAL", r: "369.600" }} bold big />
      <div style={{ textAlign: "center", fontSize: 26, marginTop: 18 }}>
        Terima kasih
      </div>
    </div>
  </div>
);
