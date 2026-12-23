import { Audio } from "@remotion/media";
import { Highlight } from "@remotion/rough-notation";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { AppScreen, DISH_TOP } from "../app-ui/AppScreen";
import { Dish } from "../app-ui/Dish";
import {
  BEZEL,
  Phone,
  PHONE_X,
  PHONE_Y,
  SCALE,
  STATUS_H,
} from "../components/Phone";
import { FoundText } from "../components/FoundText";
import { DISH_Y, Receipt, RECEIPT_H, RECEIPT_W } from "../components/Receipt";
import { DISHES } from "../data";
import { SOFIA } from "../fonts";

// Adegan 2, 135 frame. Frame di sini lokal: tambah 60 untuk frame di rencana.
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const LANDS = [88, 94, 100, 106, 112];
const FLIGHT = 11;
const SCROLL_END = 728;
const ROW_X = PHONE_X + (BEZEL + 36) * SCALE;
const rowY = (i: number) =>
  PHONE_Y + (BEZEL + STATUS_H + DISH_TOP[i] - SCROLL_END) * SCALE;

// Titik tengah, ukuran, dan kemiringan struk pada satu frame.
const receiptAt = (f: number) => ({
  x: interpolate(f, [76, 88], [540, 812], { ...clamp, easing: IN_OUT }),
  y: interpolate(f, [76, 88, 103, 114], [945, 1668, 1668, 2300], {
    ...clamp,
    easing: [IN_OUT, Easing.linear, Easing.in(Easing.cubic)],
  }),
  scale: interpolate(f, [34, 40, 76, 88], [1.05, 1, 1, 0.52], {
    ...clamp,
    easing: IN_OUT,
  }),
  rotate: interpolate(f, [76, 88], [0, 7], { ...clamp, easing: IN_OUT }),
});

const FlyingRow: React.FC<{ index: number; frame: number }> = ({
  index,
  frame,
}) => {
  const land = LANDS[index];
  const start = land - FLIGHT;
  if (frame < start || frame >= land) return null;
  const r = receiptAt(start);
  const p = interpolate(frame, [start, land], [0, 1], {
    ...clamp,
    easing: IN_OUT,
  });
  const fromX = r.x - (RECEIPT_W / 2 - 30) * r.scale;
  const fromY = r.y + (DISH_Y[index] - RECEIPT_H / 2 - 30) * r.scale;
  const x = interpolate(p, [0, 1], [fromX, ROW_X]);
  const y =
    interpolate(p, [0, 1], [fromY, rowY(index)]) - Math.sin(p * Math.PI) * 70;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 358,
        scale: String(interpolate(p, [0, 1], [SCALE * 0.45, SCALE])),
        rotate: `${interpolate(p, [0, 1], [7, 0])}deg`,
        transformOrigin: "0 0",
        opacity: interpolate(p, [0, 0.15], [0, 1], clamp),
        background: "#fff",
        borderRadius: 18,
        boxShadow: `0 0 0 8px #fff, 0 ${18 * (1 - p)}px 40px rgba(20,20,19,${0.3 * (1 - p)})`,
        font: `450 17px/1.4 "${SOFIA}"`,
        ["--line" as string]: "transparent",
        ["--soft" as string]: "#5f5f5c",
        ["--clay" as string]: "#9a3a0a",
      }}
    >
      <Dish index={index} />
    </div>
  );
};

// Satu foto dari dua bagian struk yang sama, lalu keduanya menyatu.
const HalfPhoto: React.FC<{ half: 0 | 1; frame: number }> = ({
  half,
  frame,
}) => {
  const join = interpolate(frame, [31, 40], [0, 1], {
    ...clamp,
    easing: IN_OUT,
  });
  const pop = interpolate(frame, [half ? 27 : 24, half ? 34 : 31], [0, 1], {
    ...clamp,
    easing: OUT,
  });
  const side = half ? 1 : -1;
  const edge = 26 * (1 - join);
  return (
    <div
      style={{
        position: "absolute",
        left: 540 - RECEIPT_W / 2 - edge,
        top: 945 - RECEIPT_H / 2 + (half ? RECEIPT_H / 2 : 0) - edge,
        width: RECEIPT_W + edge * 2,
        height: RECEIPT_H / 2 + edge * 2,
        translate: `${side * 90 * (1 - join)}px ${side * 24 * (1 - join) + (1 - pop) * 500}px`,
        rotate: `${side * 5 * (1 - join) + (1 - pop) * side * 18}deg`,
        scale: String(0.35 + 0.6 * pop + 0.05 * join),
        opacity: pop > 0 ? 1 : 0,
        overflow: "hidden",
        borderRadius: 30 * (1 - join),
        background: `rgba(180,85,31,${1 - join})`,
        boxShadow: `0 0 0 ${12 * (1 - join)}px #fff, 0 30px 60px rgba(20,20,19,${0.35 * (1 - join)})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: edge,
          top: edge - (half ? RECEIPT_H / 2 : 0),
        }}
      >
        <Receipt />
      </div>
    </div>
  );
};

export const ScanScene: React.FC = () => {
  const frame = useCurrentFrame();
  const r = receiptAt(frame);
  const filled = frame >= 40;
  const beam = interpolate(frame, [40, 74], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.45, 0.05, 0.55, 0.95),
  });
  const beamY = beam * RECEIPT_H;
  const beamOn = interpolate(frame, [38, 41, 73, 77], [0, 1, 1, 0], clamp);

  return (
    <AbsoluteFill style={{ background: "#f3f0ee", fontFamily: SOFIA }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{ position: "absolute" }}
      >
        <circle cx="930" cy="560" r="430" fill="#eae3dc" />
        <path
          d="M-40 1500C160 1580 330 1380 470 1010S800 360 1130 470"
          stroke="#f37338"
          strokeWidth="6"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={interpolate(frame, [0, 34], [1, 0], {
            ...clamp,
            easing: OUT,
          })}
        />
      </svg>

      {/* HP: naik, kamera mendekat ke tombol, lalu mundur saat foto diambil */}
      <Interactive.Div
        name="Kamera HP"
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "540px 440px",
          translate: interpolate(frame, [0, 13], ["0px 1500px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [8, 18, 24, 36], [1, 1.24, 1.24, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.65, 0, 0.35, 1),
          }),
        }}
      >
        <Phone
          scroll={interpolate(frame, [74, 88], [0, SCROLL_END], {
            ...clamp,
            easing: IN_OUT,
          })}
        >
          <AppScreen
            filled={filled}
            pressed={interpolate(frame, [16, 18, 22], [0, 1, 0], clamp)}
            rowOpacity={(i) => (frame >= LANDS[i] ? 1 : 0)}
            rowFlash={(i) =>
              interpolate(frame, [LANDS[i], LANDS[i] + 10], [1, 0], clamp) *
              (frame >= LANDS[i] ? 1 : 0)
            }
            offMark={interpolate(frame, [114, 126], [0, 1], {
              ...clamp,
              easing: IN_OUT,
            })}
          />
        </Phone>
        {/* Ketukan jari */}
        <div
          style={{
            position: "absolute",
            left: 354 - 44,
            top: 1202 - 44,
            width: 88,
            height: 88,
            borderRadius: 44,
            background: "rgba(243,115,56,.55)",
            border: "4px solid #fff",
            boxSizing: "border-box",
            opacity: interpolate(frame, [10, 13, 21, 24], [0, 1, 1, 0], clamp),
            scale: String(
              interpolate(frame, [10, 16, 18, 22], [1.6, 1.15, 0.8, 1], clamp),
            ),
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 354 - 44,
            top: 1202 - 44,
            width: 88,
            height: 88,
            borderRadius: 44,
            border: "6px solid #f37338",
            boxSizing: "border-box",
            opacity: interpolate(frame, [18, 19, 28], [0, 0.9, 0], clamp),
            scale: String(interpolate(frame, [18, 28], [0.8, 3.2], clamp)),
          }}
        />
      </Interactive.Div>

      {/* Latar meredup saat struk jadi fokus */}
      <AbsoluteFill
        style={{
          background: "#f3f0ee",
          opacity: interpolate(
            frame,
            [26, 36, 74, 84],
            [0, 0.82, 0.82, 0],
            clamp,
          ),
        }}
      />

      {frame >= 24 && frame < 40 ? (
        <>
          <HalfPhoto half={0} frame={frame} />
          <HalfPhoto half={1} frame={frame} />
        </>
      ) : null}

      {/* Struk utuh dan garis pemindai */}
      {frame >= 40 && frame < 115 ? (
        <div
          style={{
            position: "absolute",
            left: r.x - RECEIPT_W / 2,
            top: r.y - RECEIPT_H / 2,
            width: RECEIPT_W,
            height: RECEIPT_H,
            scale: String(r.scale),
            rotate: `${r.rotate}deg`,
            filter: "drop-shadow(0 26px 40px rgba(20,20,19,.25))",
          }}
        >
          <Receipt />
          {DISHES.map((d, i) => (
            <div
              key={d.name}
              style={{
                position: "absolute",
                left: 34,
                top: DISH_Y[i] - 21,
                height: 42,
                width: RECEIPT_W - 68,
                borderRadius: 10,
                background: "#f37338",
                mixBlendMode: "multiply",
                opacity: 0.38 * (frame >= LANDS[i] - FLIGHT ? 0.35 : 1),
                transformOrigin: "0 50%",
                scale: `${interpolate(beamY, [DISH_Y[i] - 10, DISH_Y[i] + 60], [0, 1], clamp)} 1`,
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              left: -50,
              right: -50,
              top: beamY - 170,
              height: 170,
              background:
                "linear-gradient(180deg, rgba(243,115,56,0), rgba(243,115,56,.34))",
              opacity: beamOn,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: -50,
              right: -50,
              top: beamY - 5,
              height: 10,
              borderRadius: 5,
              background: "#f37338",
              boxShadow: "0 0 34px 10px rgba(243,115,56,.65)",
              opacity: beamOn,
            }}
          />
        </div>
      ) : null}

      {DISHES.map((d, i) => (
        <FlyingRow key={d.name} index={i} frame={frame} />
      ))}

      {/* Status dari aplikasi, diangkat keluar supaya terbaca */}
      <Interactive.Div
        name="Status membaca"
        style={{
          position: "absolute",
          left: 130,
          top: 1472,
          width: 820,
          height: 96,
          borderRadius: 48,
          background: "#141413",
          color: "#f3f0ee",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 42,
          fontWeight: 500,
          letterSpacing: "-0.01em",
          fontVariantNumeric: "tabular-nums",
          overflow: "hidden",
          opacity: interpolate(frame, [36, 41, 74, 78], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [36, 44], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            height: 10,
            width: `${beam * 100}%`,
            background: "#f37338",
          }}
        />
        Reading the receipt, try 1, {Math.round(beam * 100)}%
      </Interactive.Div>

      <Interactive.Div
        name="Status selesai"
        style={{
          position: "absolute",
          left: 110,
          top: 1462,
          width: 860,
          height: 116,
          borderRadius: 58,
          background: "#141413",
          color: "#f3f0ee",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          fontSize: 38,
          lineHeight: 1.1,
          fontWeight: 500,
          boxShadow: "0 20px 44px rgba(20,20,19,.3)",
          opacity: interpolate(frame, [103, 107], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [103, 115], [0.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
          }),
        }}
      >
        <FoundText check={interpolate(frame, [108, 116], [0, 1], clamp)} />
      </Interactive.Div>

      {/* Teks iklan */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 232,
          height: 130,
          overflow: "hidden",
          textAlign: "center",
          fontSize: 104,
          lineHeight: "130px",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          color: "#141413",
          whiteSpace: "nowrap",
        }}
      >
        <Interactive.Div
          name="Teks: Foto struknya"
          style={{
            position: "absolute",
            inset: 0,
            translate: interpolate(
              frame,
              [6, 15, 50, 56],
              ["0px 140px", "0px 0px", "0px 0px", "0px -140px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: [
                  Easing.bezier(0.16, 1, 0.3, 1),
                  Easing.linear,
                  Easing.bezier(0.7, 0, 0.84, 0),
                ],
              },
            ),
          }}
        >
          Foto struknya
        </Interactive.Div>
        <Interactive.Div
          name="Teks: Menu terisi otomatis"
          style={{
            position: "absolute",
            inset: 0,
            translate: interpolate(frame, [56, 66], ["0px 140px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Menu terisi{" "}
          <Highlight
            color="rgba(243,115,56,.5)"
            progress={interpolate(frame, [68, 82], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            otomatis
          </Highlight>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Keterangan kecil"
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 370,
          textAlign: "center",
          fontSize: 36,
          fontWeight: 500,
          color: "#5f5f5c",
          opacity: interpolate(frame, [38, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Proses baca dipercepat
      </Interactive.Div>

      {/* Kilat kamera */}
      <AbsoluteFill
        style={{
          background: "#fff",
          opacity: interpolate(frame, [23, 24, 31], [0, 0.95, 0], clamp),
        }}
      />

      <Audio
        name="SFX HP masuk"
        src={staticFile("sfx/whip.wav")}
        volume={0.7}
      />
      <Audio
        name="SFX ketuk"
        from={18}
        src={staticFile("sfx/mouse-click.wav")}
        volume={1}
      />
      <Audio
        name="SFX kamera"
        from={24}
        src={staticFile("sfx/shutter-modern.wav")}
        volume={1}
      />
      <Audio
        name="SFX pindai"
        from={40}
        src={staticFile("sfx/whoosh.wav")}
        playbackRate={0.3}
        volume={0.7}
      />
      <Audio
        name="SFX struk"
        from={82}
        src={staticFile("sfx/page-turn.wav")}
        volume={0.9}
      />
      <Audio
        name="SFX menu 1"
        from={88}
        src={staticFile("sfx/switch.wav")}
        volume={0.8}
        toneFrequency={0.94}
      />
      <Audio
        name="SFX menu 2"
        from={94}
        src={staticFile("sfx/switch.wav")}
        volume={0.8}
      />
      <Audio
        name="SFX menu 3"
        from={100}
        src={staticFile("sfx/switch.wav")}
        volume={0.8}
        toneFrequency={1.06}
      />
      <Audio
        name="SFX menu 4"
        from={106}
        src={staticFile("sfx/switch.wav")}
        volume={0.8}
        toneFrequency={1.12}
      />
      <Audio
        name="SFX menu 5"
        from={112}
        src={staticFile("sfx/switch.wav")}
        volume={0.9}
        toneFrequency={1.19}
      />
    </AbsoluteFill>
  );
};
