import { Series } from "remotion";
import { HookScene } from "./scenes/01-Hook";
import { ScanScene } from "./scenes/02-Scan";
import { PeopleScene } from "./scenes/03-People";
import { PickScene } from "./scenes/04-Pick";
import { MatchScene } from "./scenes/05-Match";
import { SettleScene } from "./scenes/06-Settle";
import { PaidScene } from "./scenes/07-Paid";
import { OfflineScene } from "./scenes/08-Offline";
import { EndCardScene } from "./scenes/09-EndCard";

// 60 + 135 + 75 + 150 + 105 + 135 + 105 + 75 + 60 = 900 frame = 30 detik.
export const Iklan: React.FC = () => (
  <Series>
    <Series.Sequence name="1 Pembuka" durationInFrames={60}>
      <HookScene />
    </Series.Sequence>
    <Series.Sequence name="2 Foto struk" durationInFrames={135}>
      <ScanScene />
    </Series.Sequence>
    <Series.Sequence name="3 Tambah nama" durationInFrames={75}>
      <PeopleScene />
    </Series.Sequence>
    <Series.Sequence name="4 Siapa makan apa" durationInFrames={150}>
      <PickScene />
    </Series.Sequence>
    <Series.Sequence name="5 Betulkan dan cocok" durationInFrames={105}>
      <MatchScene />
    </Series.Sequence>
    <Series.Sequence name="6 Hasil pembagian" durationInFrames={135}>
      <SettleScene />
    </Series.Sequence>
    <Series.Sequence name="7 Kirim dan lunas" durationInFrames={105}>
      <PaidScene />
    </Series.Sequence>
    <Series.Sequence name="8 Offline" durationInFrames={75}>
      <OfflineScene />
    </Series.Sequence>
    <Series.Sequence name="9 Penutup" durationInFrames={60}>
      <EndCardScene />
    </Series.Sequence>
  </Series>
);
