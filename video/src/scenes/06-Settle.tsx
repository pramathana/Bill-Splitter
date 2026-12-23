import { Highlight } from "@remotion/rough-notation";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BillApp } from "../app-ui/BillApp";
import { Backdrop } from "../components/Backdrop";
import { Camera } from "../components/Camera";
import { Caption } from "../components/Caption";
import { Phone } from "../components/Phone";
import { Sfx } from "../components/Sfx";
import { Tap } from "../components/Tap";
import { DISHES, rp } from "../data";
import { SOFIA } from "../fonts";
import { clamp, CREAM, IN_OUT, ORANGE, OUT } from "../theme";
import { FULL } from "./04-Pick";

export const FIXED = DISHES.map((d, i) =>
  i === 1 ? "Ayam Bakar Madu" : d.name,
);

// Adegan 6, 135 frame: momen utama, bagian tiap orang.
export const SettleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [7, 35], [0, 1], { ...clamp, easing: OUT });
  return (
    <AbsoluteFill style={{ fontFamily: SOFIA }}>
      <Backdrop base={CREAM} wipes={[{ at: 0, color: ORANGE, y: 300 }]} />
      <Camera
        zoom={interpolate(
          frame,
          [0, 10, 55, 65, 90, 100],
          [1.1, 0.94, 0.94, 1.24, 1.24, 1.24],
          {
            ...clamp,
            easing: IN_OUT,
          },
        )}
      >
        <Phone
          scroll={interpolate(
            frame,
            [0, 12, 55, 65, 91, 101],
            [1512, 1768, 1768, 1800, 1800, 2122],
            {
              ...clamp,
              easing: IN_OUT,
            },
          )}
        >
          <BillApp
            active={3}
            w={FULL}
            names={FIXED}
            side={{
              head: `Dimas is owed ${rp(Math.round((281000 * grow) / 1000) * 1000)}`,
              grow,
              payer: interpolate(frame, [59, 64, 74, 78], [0, 1, 1, 0], clamp),
              round: interpolate(frame, [75, 80, 91, 95], [0, 1, 1, 0], clamp),
              open: interpolate(frame, [102, 116], [0, 1], clamp),
            }}
          >
            <Tap target="open1" at={101} />
          </BillApp>
        </Phone>
      </Camera>
      <Caption
        from={2}
        to={56}
        lines={[
          "Ketahuan siapa",
          <Highlight
            key="h"
            color="rgba(255,255,255,.5)"
            progress={interpolate(frame, [16, 30], [0, 1], clamp)}
          >
            bayar berapa
          </Highlight>,
        ]}
      />
      <Caption from={56} to={94} lines={["Bisa dibulatkan juga"]} />
      <Caption from={94} lines={["Rinciannya jelas"]} />
      <Sfx name="whoosh" at={0} volume={1} />
      <Sfx name="switch" at={35} volume={0.8} />
      <Sfx name="switch" at={59} volume={0.65} />
      <Sfx name="switch" at={75} volume={0.65} tone={1.1} />
      <Sfx name="mouse-click" at={101} volume={0.9} />
      <Sfx name="page-turn" at={103} volume={0.5} />
    </AbsoluteFill>
  );
};
