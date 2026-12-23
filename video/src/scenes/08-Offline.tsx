import { Highlight } from "@remotion/rough-notation";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BillApp } from "../app-ui/BillApp";
import { Backdrop } from "../components/Backdrop";
import { Camera } from "../components/Camera";
import { Caption } from "../components/Caption";
import { Phone, PLANE } from "../components/Phone";
import { Sfx } from "../components/Sfx";
import { SOFIA } from "../fonts";
import { clamp, IN_OUT, PEOPLE, POP } from "../theme";
import { FULL } from "./04-Pick";
import { FIXED } from "./06-Settle";

const CHIPS = [
  { text: "9 mata uang", x: 50, y: 890 },
  { text: "Banyak foto", x: 690, y: 970 },
  { text: "Ketik manual", x: 40, y: 1130 },
  { text: "Undo", x: 800, y: 1210 },
  { text: "Tersimpan otomatis", x: 50, y: 1370 },
  { text: "New bill", x: 740, y: 1450 },
];

// Adegan 8, 75 frame: offline, foto tetap di perangkat, dan fitur lain.
export const OfflineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const plane = interpolate(frame, [2, 34], [0, 1], {
    ...clamp,
    easing: IN_OUT,
  });
  return (
    <AbsoluteFill style={{ fontFamily: SOFIA }}>
      <Backdrop base={PEOPLE[2].color} wipes={[{ at: 0, color: "#2f55a8" }]} />
      <Camera
        zoom={interpolate(frame, [0, 12], [0.94, 0.84], {
          ...clamp,
          easing: IN_OUT,
        })}
      >
        <Phone
          scroll={interpolate(frame, [0, 12], [500, 0], {
            ...clamp,
            easing: IN_OUT,
          })}
          airplane={interpolate(frame, [5, 14], [0, 1], {
            ...clamp,
            easing: POP,
          })}
        >
          <BillApp active={3} w={FULL} names={FIXED}>
            {/* Gembok di atas foto struk */}
            <div
              style={{
                position: "absolute",
                left: 215 - 42,
                top: 419 - 42,
                width: 84,
                height: 84,
                borderRadius: 42,
                background: "#141413",
                display: "grid",
                placeItems: "center",
                scale: String(
                  interpolate(frame, [12, 22], [0, 1], {
                    ...clamp,
                    easing: POP,
                  }),
                ),
              }}
            >
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 11V8a5 5 0 0 1 10 0v3"
                  stroke="#fff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <rect
                  x="4.5"
                  y="10.5"
                  width="15"
                  height="11"
                  rx="3"
                  fill="#f37338"
                />
              </svg>
            </div>
          </BillApp>
        </Phone>
      </Camera>
      <svg
        width="130"
        height="130"
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          left: interpolate(plane, [0, 1], [-160, 1140]),
          top: interpolate(plane, [0, 0.5, 1], [900, 640, 120]),
          rotate: `${interpolate(plane, [0, 1], [70, 48])}deg`,
        }}
      >
        <path d={PLANE} fill="#fff" />
      </svg>
      {CHIPS.map((c, i) => {
        const at = 10 + i * 3;
        return (
          <div
            key={c.text}
            style={{
              position: "absolute",
              left: c.x,
              top: c.y + Math.sin((frame + i * 11) / 10) * 6,
              height: 96,
              borderRadius: 48,
              padding: "0 38px",
              background: "#fcfbfa",
              color: "#141413",
              fontSize: 46,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              display: "flex",
              alignItems: "center",
              gap: 18,
              boxShadow: "0 18px 40px rgba(10,20,50,.35)",
              scale: String(
                interpolate(frame, [at, at + 11], [0, 1], {
                  ...clamp,
                  easing: POP,
                }),
              ),
            }}
          >
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                background: "#f37338",
              }}
            />
            {c.text}
          </div>
        );
      })}
      <Caption
        from={2}
        color="#fff"
        lines={[
          <Highlight
            key="o"
            color="rgba(243,115,56,.95)"
            progress={interpolate(frame, [10, 20], [0, 1], clamp)}
          >
            Offline.
          </Highlight>,
          "Foto tetap di HP.",
        ]}
      />
      <Sfx name="whip" at={0} volume={0.8} />
      <Sfx name="whoosh" at={4} volume={0.4} rate={0.5} />
      {CHIPS.map((_, i) => (
        <Sfx
          key={i}
          name="switch"
          at={10 + i * 3}
          volume={0.5}
          tone={0.9 + i * 0.07}
        />
      ))}
    </AbsoluteFill>
  );
};
