import { AbsoluteFill } from "remotion";
import { BillApp } from "./app-ui/BillApp";
import { BEZEL, Phone, PHONE_X, PHONE_Y, SCALE } from "./components/Phone";
import { SOFIA } from "./fonts";
import { FULL } from "./scenes/04-Pick";
import { FIXED } from "./scenes/06-Settle";

// Isi layar HP saja (tanpa bodi), untuk gambar iklan 3D di folder ../gambar.
export const LAYAR_W = Math.round(430 * SCALE);
export const LAYAR_H = Math.round(738 * SCALE);

export const LayarHp: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SOFIA, background: "#f3f0ee" }}>
    <div
      style={{
        position: "absolute",
        left: -(PHONE_X + BEZEL * SCALE),
        top: -(PHONE_Y + BEZEL * SCALE),
      }}
    >
      <Phone scroll={1768}>
        <BillApp
          active={3}
          w={FULL}
          names={FIXED}
          side={{ head: "Dimas is owed Rp\u00a0281.000", grow: 1 }}
        />
      </Phone>
    </div>
  </AbsoluteFill>
);
