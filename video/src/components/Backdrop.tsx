import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, CREAM, IN_OUT } from "../theme";

export type Wipe = { at: number; color: string; x?: number; y?: number };

// Latar dengan lingkaran dan garis lengkung. Warna berganti lewat lingkaran
// yang membesar dari titik (x, y).
export const Backdrop: React.FC<{
  base?: string;
  wipes?: Wipe[];
  line?: string;
}> = ({
  base = CREAM,
  wipes = [],
  line = "M-40 1500C160 1580 330 1380 470 1010S800 360 1130 470",
}) => {
  const frame = useCurrentFrame();
  const deco = (color: string) => {
    const light = color === CREAM;
    return (
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{ position: "absolute" }}
      >
        <circle
          cx="930"
          cy="560"
          r="430"
          fill={light ? "#eae3dc" : "#ffffff"}
          opacity={light ? 1 : 0.1}
        />
        <path
          d={line}
          stroke={light ? "#f37338" : "#ffffff"}
          opacity={light ? 1 : 0.55}
          strokeWidth="6"
        />
      </svg>
    );
  };
  return (
    <AbsoluteFill style={{ background: base }}>
      {deco(base)}
      {wipes.map(({ at, color, x = 540, y = 1100 }) =>
        frame < at ? null : (
          <AbsoluteFill
            key={at}
            style={{
              background: color,
              clipPath: `circle(${interpolate(
                frame,
                [at, at + 11],
                [40, 2000],
                {
                  ...clamp,
                  easing: IN_OUT,
                },
              )}px at ${x}px ${y}px)`,
            }}
          >
            {deco(color)}
          </AbsoluteFill>
        ),
      )}
    </AbsoluteFill>
  );
};
