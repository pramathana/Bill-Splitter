import { Box, Highlight } from "@remotion/rough-notation";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BillApp } from "../app-ui/BillApp";
import { Backdrop } from "../components/Backdrop";
import { Camera } from "../components/Camera";
import { Caption } from "../components/Caption";
import { Phone } from "../components/Phone";
import { Sfx } from "../components/Sfx";
import { Tap } from "../components/Tap";
import { SOFIA } from "../fonts";
import { clamp, IN_OUT, OUT, PEOPLE } from "../theme";

// [frame, menu, orang]; orang -1 berarti tombol "All"
const PICKS: [number, number, number][] = [
  [15, 0, 0],
  [59, 3, -1],
  [71, 4, -1],
  [107, 1, 1],
  [121, 0, 2],
  [135, 2, 3],
];
const NEXTS = [100, 114, 128];

const Burst: React.FC<{ at: number; y: number }> = ({ at, y }) => {
  const frame = useCurrentFrame();
  if (frame < at || frame > at + 18) return null;
  const p = interpolate(frame, [at, at + 18], [0, 1], {
    ...clamp,
    easing: OUT,
  });
  return PEOPLE.map((q, i) => (
    <div
      key={q.name}
      style={{
        position: "absolute",
        left: 372 - 15 - p * (50 + i * 62),
        top: y - 15 - Math.sin(p * Math.PI) * (46 + (i % 2) * 22),
        width: 34,
        height: 34,
        borderRadius: 17,
        background: q.color,
        border: "2.5px solid #fff",
        boxSizing: "border-box",
        color: "#fff",
        fontSize: 16,
        fontWeight: 700,
        display: "grid",
        placeItems: "center",
        opacity: interpolate(p, [0, 0.1, 0.8, 1], [0, 1, 1, 0], clamp),
      }}
    >
      {q.name[0]}
    </div>
  ));
};

export const FULL = [
  [1, 0, 1, 0],
  [0, 1, 0, 0],
  [0, 0, 0, 1],
  [1, 1, 1, 1],
  [1, 1, 1, 1],
];

// Adegan 4, 150 frame: memilih siapa makan apa.
export const PickScene: React.FC = () => {
  const frame = useCurrentFrame();
  const active = NEXTS.filter((n) => frame >= n + 1).length;
  const w = FULL.map((r) => r.map(() => 0));
  for (const [at, dish, who] of PICKS) {
    if (frame < at + 1) continue;
    if (who < 0) w[dish] = [1, 1, 1, 1];
    else w[dish][who] = 1;
  }
  const down = (at: number) => frame >= at - 1 && frame < at + 3;
  const pick = PICKS.find(([at, , who]) => who >= 0 && down(at));
  return (
    <AbsoluteFill style={{ fontFamily: SOFIA }}>
      <Backdrop
        wipes={[
          { at: 0, color: PEOPLE[0].color, y: 300 },
          ...NEXTS.map((at, i) => ({
            at,
            color: PEOPLE[i + 1].color,
            x: 280,
            y: 1420,
          })),
        ]}
      />
      <Camera
        zoom={interpolate(frame, [52, 60, 88, 97], [1, 1.12, 1.12, 1], {
          ...clamp,
          easing: IN_OUT,
        })}
      >
        <Phone
          scroll={interpolate(frame, [0, 11], [545, 932], {
            ...clamp,
            easing: IN_OUT,
          })}
        >
          <BillApp
            active={active}
            w={w}
            pressed={
              pick ? "dish" + pick[1] : NEXTS.some(down) ? "next" : undefined
            }
            flash={(i) =>
              Math.max(
                0,
                ...PICKS.filter(([at, d]) => d === i && frame > at).map(
                  ([at]) =>
                    interpolate(frame, [at + 1, at + 13], [1, 0], clamp),
                ),
              )
            }
          >
            {PICKS.map(([at, dish, who]) => (
              <Tap key={at} at={at} target={(who < 0 ? "all" : "box") + dish} />
            ))}
            {NEXTS.map((at) => (
              <Tap key={at} at={at} target="next" spot={[95, 1430]} />
            ))}
            <Burst at={60} y={1256} />
            <Burst at={72} y={1335} />
          </BillApp>
        </Phone>
      </Camera>
      <Caption
        from={3}
        to={50}
        color="#fff"
        lines={[
          "Tap menu",
          <Highlight
            key="h"
            color="rgba(255,255,255,.26)"
            progress={interpolate(frame, [16, 27], [0, 1], clamp)}
          >
            yang dimakan
          </Highlight>,
        ]}
      />
      <Caption
        from={50}
        to={96}
        color="#fff"
        lines={[
          "Makan bareng?",
          <span key="l">
            Tekan{" "}
            <Box
              color="#fff"
              strokeWidth={7}
              progress={interpolate(frame, [62, 74], [0, 1], clamp)}
            >
              <span style={{ padding: "0 18px" }}>All</span>
            </Box>
          </span>,
        ]}
      />
      <Caption
        from={96}
        color="#fff"
        lines={["Lanjut ke orang", "berikutnya"]}
      />
      <Sfx name="whip" at={0} volume={0.4} />
      {PICKS.map(([at], i) => (
        <Sfx
          key={at}
          name="mouse-click"
          at={at}
          volume={0.9}
          tone={1 + (i % 3) * 0.05}
        />
      ))}
      <Sfx name="switch" at={61} volume={0.6} />
      <Sfx name="switch" at={73} volume={0.6} tone={1.1} />
      {NEXTS.map((at, i) => (
        <Sfx key={at} name="whip" at={at} volume={0.5} tone={1 + i * 0.08} />
      ))}
    </AbsoluteFill>
  );
};
