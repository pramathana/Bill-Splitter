import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const SOFIA = "Sofia Sans App";

loadFont({
  family: SOFIA,
  url: staticFile("fonts/SofiaSans.woff2"),
  weight: "1 1000",
});
