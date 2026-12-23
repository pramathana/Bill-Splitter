// HP dengan layar selebar 430px CSS, diperbesar SCALE kali.
export const SCALE = 1.84;
export const BEZEL = 10;
export const STATUS_H = 44;
export const PHONE_W = (430 + BEZEL * 2) * SCALE;
export const PHONE_X = (1080 - PHONE_W) / 2;
export const PHONE_Y = 440;
export const PLANE =
  "M21.5 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5v5.5l-2 1.5V22l3.5-1 3.5 1v-1.5l-2-1.5v-5.5z";
const SCREEN_H = 880;

export const Phone: React.FC<{
  scroll: number;
  airplane?: number;
  children: React.ReactNode;
}> = ({ scroll, airplane = 0, children }) => (
  <div
    style={{
      position: "absolute",
      left: PHONE_X,
      top: PHONE_Y,
      width: 430 + BEZEL * 2,
      height: SCREEN_H + BEZEL * 2,
      scale: String(SCALE),
      transformOrigin: "0 0",
      borderRadius: 58,
      background: "#141413",
      boxShadow: "0 30px 70px rgba(20,20,19,.28), inset 0 0 0 1.5px #55524d",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: BEZEL,
        borderRadius: 48,
        overflow: "hidden",
        background: "#f3f0ee",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          top: STATUS_H,
          translate: `0px ${-scroll}px`,
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: -2,
          height: STATUS_H + 2,
          background: "#f3f0ee",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "4px 30px 0",
          boxSizing: "border-box",
          fontWeight: 700,
          fontSize: 16,
          color: "#141413",
        }}
      >
        <span>19.30</span>
        <span
          style={{
            width: 96,
            height: 26,
            borderRadius: 13,
            background: "#141413",
          }}
        />
        {airplane > 0 ? (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            style={{ position: "absolute", right: 66, scale: String(airplane) }}
          >
            <path d={PLANE} fill="#f37338" />
          </svg>
        ) : null}
        <svg width="28" height="14" viewBox="0 0 28 14" fill="none">
          <rect
            x="1"
            y="1"
            width="23"
            height="12"
            rx="4"
            stroke="#141413"
            strokeWidth="1.6"
          />
          <rect x="3.5" y="3.5" width="16" height="7" rx="2" fill="#141413" />
          <path
            d="M26 5v4"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  </div>
);
