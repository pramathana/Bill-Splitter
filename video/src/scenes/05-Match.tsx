import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Highlight } from "@remotion/rough-notation";
import { BillApp } from "../app-ui/BillApp";
import { Backdrop } from "../components/Backdrop";
import { Camera } from "../components/Camera";
import { Caption } from "../components/Caption";
import { Phone } from "../components/Phone";
import { Receipt, RECEIPT_W } from "../components/Receipt";
import { Sfx } from "../components/Sfx";
import { Tap } from "../components/Tap";
import { DISHES } from "../data";
import { SOFIA } from "../fonts";
import { clamp, CREAM, IN_OUT, OUT, PEOPLE } from "../theme";
import { FULL } from "./04-Pick";

// Nama kedua dibetulkan: hapus "kr", ketik "akar". [frame, nama, posisi kursor]
const TYPING: [number, string, number][] = [
  [8, "Ayam Bkr Madu", 8],
  [11, "Ayam Bk Madu", 7],
  [14, "Ayam B Madu", 6],
  [17, "Ayam Ba Madu", 7],
  [20, "Ayam Bak Madu", 8],
  [23, "Ayam Baka Madu", 9],
  [26, "Ayam Bakar Madu", 10],
];
const FIELDS = [46, 52, 58];

// Adegan 5, 105 frame: betulkan nama, cek pajak, lalu cocokkan totalnya.
export const MatchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const typed = TYPING.filter(([at]) => frame >= at).pop();
  const names = DISHES.map((d, i) => (i === 1 && typed ? typed[1] : d.name));
  const slip = interpolate(frame, [70, 80], [0, 1], { ...clamp, easing: OUT });
  return (
    <AbsoluteFill style={{ fontFamily: SOFIA }}>
      <Backdrop
        base={PEOPLE[3].color}
        wipes={[{ at: 0, color: CREAM, y: 300 }]}
      />
      <Camera
        zoom={interpolate(
          frame,
          [4, 12, 33, 41, 68, 77],
          [1, 1.24, 1.24, 1.12, 1.12, 1.24],
          {
            ...clamp,
            easing: IN_OUT,
          },
        )}
      >
        <Phone
          scroll={interpolate(
            frame,
            [32, 42, 67, 77],
            [932, 1355, 1355, 1716],
            {
              ...clamp,
              easing: IN_OUT,
            },
          )}
        >
          <BillApp
            active={3}
            w={FULL}
            names={names}
            edit={frame >= 4}
            caretAt={typed && frame < 34 ? typed[2] : undefined}
            panel={frame >= 39}
            field={(i) =>
              i < 3
                ? interpolate(frame, [FIELDS[i], FIELDS[i] + 5], [0, 1], clamp)
                : 0
            }
            match={interpolate(frame, [79, 91], [0, 1], {
              ...clamp,
              easing: IN_OUT,
            })}
            pressed={frame < 4 && frame > 0 ? "edit" : undefined}
          >
            <Tap target="edit" at={2} spot={[127, 1430]} />
            <Tap target="more" at={38} />
          </BillApp>
        </Phone>
      </Camera>
      {/* Potongan struk sebagai pembanding total */}
      <div
        style={{
          position: "absolute",
          left: 540 - (RECEIPT_W * 1.2) / 2,
          top: 1240,
          width: RECEIPT_W,
          height: 372,
          transformOrigin: "0 0",
          scale: "1.2",
          translate: `${(1 - slip) * 1000}px 0px`,
          rotate: `${(1 - slip) * 14 - 2}deg`,
          filter: "drop-shadow(0 20px 34px rgba(20,20,19,.32))",
          opacity: slip > 0 ? 1 : 0,
        }}
      >
        <div
          style={{
            position: "relative",
            width: RECEIPT_W,
            height: 372,
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: -588 }}>
            <Receipt />
          </div>
          <div
            style={{
              position: "absolute",
              left: 32,
              top: 768 - 588 - 31,
              width: RECEIPT_W - 64,
              height: 62,
              borderRadius: 12,
              background: "#f37338",
              mixBlendMode: "multiply",
              opacity: 0.42,
              transformOrigin: "0 50%",
              scale: `${interpolate(frame, [79, 89], [0, 1], { ...clamp, easing: IN_OUT })} 1`,
            }}
          />
        </div>
      </div>
      <Caption from={0} to={34} lines={["Salah baca?", "Betulkan"]} />
      <Caption
        from={34}
        to={69}
        lines={["Diskon, servis,", "pajak dihitung"]}
      />
      <Caption
        from={69}
        lines={[
          <span key="c">
            <Highlight
              color="rgba(243,115,56,.5)"
              progress={interpolate(frame, [80, 91], [0, 1], clamp)}
            >
              Cocok
            </Highlight>{" "}
            dengan struk
          </span>,
        ]}
      />
      <Sfx name="mouse-click" at={2} volume={1} />
      {TYPING.slice(1).map(([at], i) => (
        <Sfx
          key={at}
          name="mouse-click"
          at={at}
          volume={0.28}
          tone={1.25 + (i % 3) * 0.12}
        />
      ))}
      <Sfx name="page-turn" at={38} volume={0.8} />
      {FIELDS.map((at, i) => (
        <Sfx
          key={at}
          name="switch"
          at={at}
          volume={0.7}
          tone={0.94 + i * 0.08}
        />
      ))}
      <Sfx name="whoosh" at={70} volume={0.5} />
      <Sfx name="ding" at={79} volume={0.75} />
    </AbsoluteFill>
  );
};
