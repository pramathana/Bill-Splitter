import { AbsoluteFill, Composition, Folder, Still } from "remotion";
import { Receipt } from "./components/Receipt";
import "./fonts";
import { Iklan } from "./Iklan";
import { LAYAR_H, LAYAR_W, LayarHp } from "./LayarHp";
import { HookScene } from "./scenes/01-Hook";
import { ScanScene } from "./scenes/02-Scan";
import { PeopleScene } from "./scenes/03-People";
import { PickScene } from "./scenes/04-Pick";
import { MatchScene } from "./scenes/05-Match";
import { SettleScene } from "./scenes/06-Settle";
import { PaidScene } from "./scenes/07-Paid";
import { OfflineScene } from "./scenes/08-Offline";
import { EndCardScene } from "./scenes/09-EndCard";

// Foto struk untuk lingkaran di aplikasi, juga dipakai menguji pembaca struk asli.
const ReceiptPhoto = () => (
  <AbsoluteFill
    style={{
      background: "#b4551f",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div style={{ rotate: "1.5deg" }}>
      <Receipt />
    </div>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Iklan"
      component={Iklan}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={900}
    />
    <Folder name="Adegan">
      <Composition
        id="Adegan1-Pembuka"
        component={HookScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={60}
      />
      <Composition
        id="Adegan2-Scan"
        component={ScanScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={135}
      />
      <Composition
        id="Adegan3-Nama"
        component={PeopleScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={75}
      />
      <Composition
        id="Adegan4-Pilih"
        component={PickScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={150}
      />
      <Composition
        id="Adegan5-Cocok"
        component={MatchScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={105}
      />
      <Composition
        id="Adegan6-Hasil"
        component={SettleScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={135}
      />
      <Composition
        id="Adegan7-Lunas"
        component={PaidScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={105}
      />
      <Composition
        id="Adegan8-Offline"
        component={OfflineScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={75}
      />
      <Composition
        id="Adegan9-Penutup"
        component={EndCardScene}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={60}
      />
    </Folder>
    <Still
      id="ReceiptPhoto"
      component={ReceiptPhoto}
      width={900}
      height={1200}
    />
    <Still
      id="LayarHp"
      component={LayarHp}
      width={LAYAR_W}
      height={LAYAR_H}
    />
  </>
);
