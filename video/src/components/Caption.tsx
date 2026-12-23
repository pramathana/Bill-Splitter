import { interpolate, useCurrentFrame } from "remotion";
import { SOFIA } from "../fonts";
import { clamp, IN, INK, OUT } from "../theme";

// Teks iklan di atas HP. Masuk dari bawah mulai `from`, lalu keluar ke atas dan
// hilang tepat di `to`, saat teks berikutnya masuk.
export const Caption: React.FC<{
  from: number;
  to?: number;
  color?: string;
  size?: number;
  lines: React.ReactNode[];
}> = ({ from, to = 9999, color = INK, size, lines }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const two = lines.length > 1;
  const fontSize = size ?? (two ? 92 : 104);
  const lh = Math.round(fontSize * (two ? 1.1 : 1.25));
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: two ? 212 : 246,
        textAlign: "center",
        fontFamily: SOFIA,
        fontSize,
        lineHeight: `${lh}px`,
        fontWeight: 700,
        letterSpacing: "-0.03em",
        whiteSpace: "nowrap",
        color,
      }}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          style={{ height: lh, clipPath: "inset(-14px -200px -20px)" }}
        >
          <div
            style={{
              translate: `0px ${
                interpolate(
                  frame,
                  [from + i * 2, from + i * 2 + 8],
                  [lh + 34, 0],
                  {
                    ...clamp,
                    easing: OUT,
                  },
                ) -
                interpolate(frame, [to - 4, to], [0, lh + 34], {
                  ...clamp,
                  easing: IN,
                })
              }px`,
            }}
          >
            {line}
          </div>
        </div>
      ))}
    </div>
  );
};
