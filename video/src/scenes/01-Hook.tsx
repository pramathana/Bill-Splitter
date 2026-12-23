import { Circle } from "@remotion/rough-notation";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Caption } from "../components/Caption";
import { Receipt, RECEIPT_H, RECEIPT_W } from "../components/Receipt";
import { Sfx } from "../components/Sfx";
import { SOFIA } from "../fonts";
import { clamp, IN, PEOPLE, POP } from "../theme";

const SPOTS = [
  { x: 150, y: 800, at: 14 },
  { x: 930, y: 900, at: 20 },
  { x: 165, y: 1330, at: 26 },
  { x: 915, y: 1420, at: 32 },
];

// Adegan 1, 60 frame: struk jatuh ke meja, semua orang bingung.
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fall = interpolate(frame, [0, 9], [0, 1], { ...clamp, easing: IN });
  const quake = interpolate(frame, [9, 11, 22], [0, 1, 0], clamp);
  const dx = (random("x" + frame) - 0.5) * 34 * quake;
  const dy = (random("y" + frame) - 0.5) * 34 * quake;
  return (
    <AbsoluteFill
      style={{ background: "#e2703a", overflow: "hidden", fontFamily: SOFIA }}
    >
      <AbsoluteFill
        style={{
          translate: `${dx}px ${dy + interpolate(frame, [53, 60], [0, -2100], { ...clamp, easing: IN })}px`,
        }}
      >
        <svg
          width="1080"
          height="4400"
          viewBox="0 0 1080 4400"
          style={{ position: "absolute" }}
        >
          <path d="M-60 760Q540 610 1140 760V4400H-60z" fill="#c9571f" />
          <ellipse
            cx="540"
            cy="1190"
            rx="500"
            ry="470"
            fill="#a84413"
            opacity=".45"
          />
          <ellipse cx="540" cy="1160" rx="490" ry="460" fill="#fcfbfa" />
          <ellipse cx="540" cy="1160" rx="370" ry="345" fill="#e8e2da" />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 540 - RECEIPT_W / 2,
            top: 1130 - RECEIPT_H / 2,
            translate: `0px ${interpolate(fall, [0, 1], [-1700, 0])}px`,
            rotate: `${interpolate(fall, [0, 1], [-24, -5]) + interpolate(frame, [9, 60], [0, 2], clamp)}deg`,
            scale: String(
              interpolate(
                frame,
                [0, 9, 13, 18],
                [1.3, 0.98, 0.92, 0.95],
                clamp,
              ),
            ),
            filter: `drop-shadow(0 ${interpolate(fall, [0, 1], [120, 20])}px 30px rgba(80,30,5,.4))`,
          }}
        >
          <Receipt />
        </div>
        {PEOPLE.map((p, i) => {
          const s = SPOTS[i];
          const pop = interpolate(frame, [s.at, s.at + 10], [0, 1], {
            ...clamp,
            easing: POP,
          });
          const ask = interpolate(frame, [s.at + 4, s.at + 14], [0, 1], {
            ...clamp,
            easing: POP,
          });
          const wob = Math.sin((frame + i * 9) / 4) * 5;
          return (
            <div
              key={p.name}
              style={{
                position: "absolute",
                left: s.x - 90,
                top: s.y - 90,
                scale: String(pop),
              }}
            >
              <div
                style={{
                  width: 180,
                  height: 180,
                  boxSizing: "border-box",
                  borderRadius: 90,
                  background: p.color,
                  border: "9px solid #fcfbfa",
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                  fontSize: 84,
                  fontWeight: 700,
                  boxShadow: "0 18px 34px rgba(80,30,5,.35)",
                }}
              >
                {p.name[0]}
              </div>
              <div
                style={{
                  position: "absolute",
                  top: -56,
                  left: i % 2 ? -30 : 116,
                  width: 96,
                  height: 96,
                  borderRadius: 48,
                  background: "#141413",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 64,
                  fontWeight: 800,
                  scale: String(ask),
                  rotate: `${wob}deg`,
                }}
              >
                ?
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
      <Caption
        from={8}
        to={53}
        size={128}
        color="#fff"
        lines={[
          "Siapa bayar",
          <Circle
            key="b"
            color="#141413"
            strokeWidth={8}
            progress={interpolate(frame, [22, 36], [0, 1], clamp)}
          >
            berapa?
          </Circle>,
        ]}
      />
      <Sfx name="whoosh" at={0} volume={0.9} />
      <Sfx name="page-turn" at={8} volume={0.8} tone={0.7} />
      {SPOTS.map((s, i) => (
        <Sfx
          key={i}
          name="switch"
          at={s.at}
          volume={0.6}
          tone={0.9 + i * 0.08}
        />
      ))}
    </AbsoluteFill>
  );
};
