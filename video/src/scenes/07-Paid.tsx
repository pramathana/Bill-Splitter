import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { BillApp } from "../app-ui/BillApp";
import { Backdrop } from "../components/Backdrop";
import { Camera } from "../components/Camera";
import { Caption } from "../components/Caption";
import { Phone } from "../components/Phone";
import { Sfx } from "../components/Sfx";
import { Tap } from "../components/Tap";
import { rp } from "../data";
import { SOFIA } from "../fonts";
import { clamp, CREAM, IN, IN_OUT, ORANGE, OUT, PEOPLE } from "../theme";
import { FULL } from "./04-Pick";
import { FIXED } from "./06-Settle";

const PAY = "Transfer bank";
const CHECKS = [64, 69, 74];
const HEADS = [
  `Dimas is owed ${rp(281000)}`,
  `Dimas is owed ${rp(178000)}`,
  `Dimas is owed ${rp(89000)}`,
  "Dimas is all paid back",
];

const Confetti: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const t = frame - at;
  const colors = [ORANGE, "#f6c667", "#fff", ...PEOPLE.map((p) => p.color)];
  return Array.from({ length: 90 }, (_, i) => {
    const r = (k: string) => random(`${k}${i}`);
    const left = i % 2 === 0;
    const vx = (left ? 1 : -1) * (10 + r("vx") * 26);
    const vy = -(34 + r("vy") * 42);
    const size = 18 + r("s") * 26;
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: (left ? -20 : 1100) + vx * t * 0.96,
          top: 1500 + vy * t + 1.55 * t * t,
          width: size,
          height: i % 3 ? size : size * 0.5,
          borderRadius: size,
          background: colors[i % colors.length],
          rotate: `${t * (r("w") * 30 - 15)}deg`,
        }}
      />
    );
  });
};

// Isi pesan sama dengan keluaran tombol "Copy summary" di aplikasi asli.
const Chat: React.FC = () => (
  <div
    style={{
      width: 880,
      borderRadius: 48,
      background: "#fcfbfa",
      boxShadow: "0 40px 90px rgba(20,20,19,.4)",
      overflow: "hidden",
      color: "#141413",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "26px 36px",
        borderBottom: "2px solid #d9d4cd",
        fontSize: 42,
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex" }}>
        {PEOPLE.map((p, i) => (
          <span
            key={p.name}
            style={{
              width: 66,
              height: 66,
              boxSizing: "border-box",
              borderRadius: 33,
              border: "4px solid #fcfbfa",
              marginLeft: i ? -22 : 0,
              background: p.color,
              color: "#fff",
              fontSize: 30,
              display: "grid",
              placeItems: "center",
            }}
          >
            {p.name[0]}
          </span>
        ))}
      </div>
      Makan Malam
    </div>
    <div style={{ padding: "36px 36px 44px", background: "#eae3dc" }}>
      <div
        style={{
          marginLeft: 60,
          borderRadius: "36px 36px 8px 36px",
          background: "#fff",
          padding: "30px 38px",
          fontSize: 38,
          lineHeight: 1.36,
          fontWeight: 500,
          whiteSpace: "pre-line",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {`Dinner bill: ${rp(369600)}, paid by Dimas\n\nRani: ${rp(103000)}\nBayu: ${rp(89000)}\nSari: ${rp(89000)}\nDimas's own share: ${rp(88600)}\n\nPay back via: Transfer bank`}
      </div>
    </div>
  </div>
);

// Adegan 7, 105 frame: kirim ringkasan, lalu semua lunas.
export const PaidScene: React.FC = () => {
  const frame = useCurrentFrame();
  const typed = Math.round(interpolate(frame, [3, 15], [0, PAY.length], clamp));
  const done = CHECKS.map((at) => frame >= at + 1);
  const paid = done.filter(Boolean).length;
  const fly = interpolate(frame, [29, 38], [0, 1], { ...clamp, easing: OUT });
  const leave = interpolate(frame, [57, 64], [0, 1], { ...clamp, easing: IN });
  return (
    <AbsoluteFill style={{ fontFamily: SOFIA }}>
      <Backdrop
        base={ORANGE}
        wipes={[
          { at: 0, color: CREAM },
          { at: 28, color: "#f6c667", y: 1300 },
          { at: 74, color: PEOPLE[2].color, y: 300 },
        ]}
      />
      <Camera
        zoom={interpolate(frame, [0, 10, 54, 63], [1.24, 1.18, 1.18, 0.94], {
          ...clamp,
          easing: IN_OUT,
        })}
      >
        <Phone
          scroll={interpolate(frame, [0, 8, 54, 63], [2230, 2320, 2320, 1786], {
            ...clamp,
            easing: IN_OUT,
          })}
        >
          <BillApp
            active={3}
            w={FULL}
            names={FIXED}
            pressed={frame >= 21 && frame < 25 ? "copy" : undefined}
            side={{
              head: HEADS[paid],
              grow: 1,
              done,
              payText: PAY.slice(0, typed),
              typing: frame < 20,
              copied: frame >= 23,
            }}
          >
            <Tap target="copy" at={22} />
            {CHECKS.map((at, i) => (
              <Tap key={at} target={"paid" + (i + 1)} at={at} />
            ))}
          </BillApp>
        </Phone>
      </Camera>
      {frame >= 29 && frame < 65 ? (
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 620,
            transformOrigin: "50% 100%",
            translate: `0px ${(1 - fly) * 420 - leave * 1700}px`,
            scale: String(0.2 + 0.8 * fly),
            rotate: `${(1 - fly) * -12 - 1.5}deg`,
            opacity: interpolate(frame, [29, 31], [0, 1], clamp),
          }}
        >
          <Chat />
        </div>
      ) : null}
      <Confetti at={77} />
      <Caption from={3} to={60} lines={["Kirim ke grup"]} />
      <Caption from={75} color="#fff" size={132} lines={["Semua lunas!"]} />
      {[3, 7, 11, 15].map((at, i) => (
        <Sfx
          key={at}
          name="mouse-click"
          at={at}
          volume={0.28}
          tone={1.25 + (i % 3) * 0.12}
        />
      ))}
      <Sfx name="mouse-click" at={22} volume={1} />
      <Sfx name="whoosh" at={29} volume={0.8} />
      <Sfx name="whip" at={57} volume={0.4} />
      {CHECKS.map((at, i) => (
        <Sfx
          key={at}
          name="switch"
          at={at}
          volume={0.85}
          tone={0.94 + i * 0.1}
        />
      ))}
      <Sfx name="ding" at={77} volume={0.95} />
    </AbsoluteFill>
  );
};
