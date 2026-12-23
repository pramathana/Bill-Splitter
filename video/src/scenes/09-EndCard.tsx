import { Highlight } from "@remotion/rough-notation";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Plate } from "../app-ui/Plate";
import { Backdrop } from "../components/Backdrop";
import { Sfx } from "../components/Sfx";
import { SOFIA } from "../fonts";
import { clamp, CREAM, OUT, POP } from "../theme";

// Adegan 9, 60 frame: penutup. Semua diam mulai frame 25.
export const EndCardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = (at: number) => ({
    opacity: interpolate(frame, [at, at + 5], [0, 1], clamp),
    translate: `0px ${interpolate(frame, [at, at + 10], [70, 0], { ...clamp, easing: OUT })}px`,
  });
  return (
    <AbsoluteFill
      style={{ fontFamily: SOFIA, color: "#141413", textAlign: "center" }}
    >
      <Backdrop
        line="M-40 900C160 990 300 860 470 640S840 130 1130 260"
        base="#2f55a8"
        wipes={[{ at: 0, color: CREAM, y: 750 }]}
      />
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 330,
          width: 600,
          height: 600,
          borderRadius: 300,
          overflow: "hidden",
          boxShadow: "0 50px 90px rgba(20,20,19,.2)",
          scale: String(
            interpolate(frame, [2, 15], [0, 1], { ...clamp, easing: POP }),
          ),
          rotate: `${interpolate(frame, [2, 15], [-40, 0], { ...clamp, easing: OUT })}deg`,
        }}
      >
        <Plate />
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 1000,
          fontSize: 112,
          lineHeight: 1.1,
          fontWeight: 700,
          letterSpacing: "-0.035em",
          whiteSpace: "nowrap",
          ...rise(6),
        }}
      >
        Dinner Bill Splitter
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 1152,
          fontSize: 60,
          lineHeight: 1.25,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          ...rise(10),
        }}
      >
        Satu struk,
        <br />
        <Highlight
          color="rgba(243,115,56,.5)"
          progress={interpolate(frame, [15, 25], [0, 1], clamp)}
        >
          semua bayar bagiannya
        </Highlight>
      </div>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: 1400,
          height: 128,
          borderRadius: 64,
          background: "#141413",
          color: "#f3f0ee",
          display: "grid",
          placeItems: "center",
          fontSize: 50,
          fontWeight: 600,
          letterSpacing: "-0.01em",
          ...rise(15),
        }}
      >
        pramathana.github.io/Bill-Splitter
      </div>
      <Sfx name="whoosh" at={0} volume={0.8} />
      <Sfx name="ding" at={18} volume={0.65} />
    </AbsoluteFill>
  );
};
