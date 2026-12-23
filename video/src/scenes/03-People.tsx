import { Underline } from "@remotion/rough-notation";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BillApp } from "../app-ui/BillApp";
import { Backdrop } from "../components/Backdrop";
import { Camera } from "../components/Camera";
import { Caption } from "../components/Caption";
import { FoundText } from "../components/FoundText";
import { Phone } from "../components/Phone";
import { Sfx } from "../components/Sfx";
import { Tap } from "../components/Tap";
import { SOFIA } from "../fonts";
import { clamp, IN_OUT, POP } from "../theme";

const NAMES = "Dimas, Rani, Bayu, Sari";
const CHIPS = [38, 42, 46, 50];

// Adegan 3, 75 frame: mengetik semua nama sekaligus.
export const PeopleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const added = frame >= 37;
  const typed = Math.round(
    interpolate(frame, [6, 32], [0, NAMES.length], clamp),
  );
  return (
    <AbsoluteFill style={{ fontFamily: SOFIA }}>
      <Backdrop />
      <Camera
        zoom={interpolate(frame, [0, 13, 62, 75], [1, 1.24, 1.24, 1], {
          ...clamp,
          easing: IN_OUT,
        })}
      >
        <Phone
          scroll={interpolate(frame, [0, 11], [728, 545], {
            ...clamp,
            easing: IN_OUT,
          })}
        >
          <BillApp
            people={added ? 4 : 0}
            chipScale={(i) =>
              interpolate(frame, [CHIPS[i] - 1, CHIPS[i] + 8], [0, 1], {
                ...clamp,
                easing: POP,
              })
            }
            input={frame >= 5 && !added ? NAMES.slice(0, typed) : undefined}
            pressed={frame >= 35 && frame < 39 ? "add" : undefined}
          >
            <Tap target="add" at={36} />
          </BillApp>
        </Phone>
      </Camera>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 1462,
          width: 860,
          height: 116,
          borderRadius: 58,
          background: "#141413",
          color: CREAM_TEXT,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          fontSize: 38,
          lineHeight: 1.1,
          fontWeight: 500,
          opacity: interpolate(frame, [0, 6], [1, 0], clamp),
          translate: `0px ${interpolate(frame, [0, 7], [0, 160], clamp)}px`,
        }}
      >
        <FoundText check={1} />
      </div>
      <Caption
        from={4}
        lines={[
          "Semua nama,",
          <Underline
            key="u"
            color="#f37338"
            strokeWidth={10}
            progress={interpolate(frame, [18, 30], [0, 1], clamp)}
          >
            sekali ketik
          </Underline>,
        ]}
      />
      {[6, 10, 14, 18, 22, 26, 30].map((at, i) => (
        <Sfx
          key={at}
          name="mouse-click"
          at={at}
          volume={0.28}
          tone={1.25 + (i % 3) * 0.12}
        />
      ))}
      <Sfx name="mouse-click" at={36} volume={1} />
      {CHIPS.map((at, i) => (
        <Sfx
          key={at}
          name="switch"
          at={at}
          volume={0.7}
          tone={0.94 + i * 0.08}
        />
      ))}
    </AbsoluteFill>
  );
};

const CREAM_TEXT = "#f3f0ee";
