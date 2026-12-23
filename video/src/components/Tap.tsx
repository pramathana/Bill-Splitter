import { useLayoutEffect, useRef } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../theme";

// Ketukan jari pada elemen di dalam layar aplikasi. Posisinya dicari dari id
// elemen, jadi tetap pas walaupun tata letaknya bergeser.
export const Tap: React.FC<{
  target: string;
  at: number;
  // Titik tetap (px layar aplikasi) untuk tombol yang berubah setelah diketuk.
  spot?: [number, number];
}> = ({ target, at, spot }) => {
  const frame = useCurrentFrame();
  const ref = useRef<HTMLDivElement>(null);
  const on = frame >= at - 7 && frame <= at + 10;

  useLayoutEffect(() => {
    const dot = ref.current;
    const root = dot?.closest<HTMLElement>(".app");
    if (!dot || !root) return;
    let el = root.querySelector<HTMLElement>("#" + target);
    let [x, y] = spot ?? [0, 0];
    if (el && !spot) {
      x = el.offsetWidth / 2;
      y = el.offsetHeight / 2;
      while (el && el !== root) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
    }
    dot.style.left = x + "px";
    dot.style.top = y + "px";
  });

  if (!on) return null;
  return (
    <div
      ref={ref}
      style={{ position: "absolute", width: 0, height: 0, zIndex: 5 }}
    >
      <div
        style={{
          position: "absolute",
          left: -24,
          top: -24,
          width: 48,
          height: 48,
          borderRadius: 24,
          background: "rgba(243,115,56,.55)",
          border: "2.5px solid #fff",
          boxShadow: "0 2px 10px rgba(20,20,19,.25)",
          opacity: interpolate(
            frame,
            [at - 7, at - 4, at + 2, at + 5],
            [0, 1, 1, 0],
            clamp,
          ),
          scale: String(
            interpolate(
              frame,
              [at - 7, at - 1, at, at + 4],
              [1.6, 1.1, 0.8, 1],
              clamp,
            ),
          ),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -24,
          top: -24,
          width: 48,
          height: 48,
          borderRadius: 24,
          border: "3.5px solid #f37338",
          opacity: interpolate(
            frame,
            [at, at + 1, at + 10],
            [0, 0.9, 0],
            clamp,
          ),
          scale: String(interpolate(frame, [at, at + 10], [0.8, 3], clamp)),
        }}
      />
    </div>
  );
};
