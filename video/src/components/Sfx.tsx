import { Audio } from "@remotion/media";
import { staticFile } from "remotion";

export type SfxName =
  | "whoosh"
  | "whip"
  | "page-turn"
  | "switch"
  | "mouse-click"
  | "shutter-modern"
  | "ding";

export const Sfx: React.FC<{
  name: SfxName;
  at: number;
  volume: number;
  tone?: number;
  rate?: number;
}> = ({ name, at, volume, tone = 1, rate = 1 }) => (
  <Audio
    name={"SFX " + name}
    from={at}
    src={staticFile(`sfx/${name}.wav`)}
    volume={volume}
    toneFrequency={tone}
    playbackRate={rate}
  />
);
