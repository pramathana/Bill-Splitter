import { Easing } from "remotion";

export const CREAM = "#f3f0ee";
export const INK = "#141413";
export const ORANGE = "#f37338";
export const PEOPLE = [
  { name: "Dimas", color: "#b4480f" },
  { name: "Rani", color: "#3f66c9" },
  { name: "Bayu", color: "#2b7a66" },
  { name: "Sari", color: "#a3406a" },
];

export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
export const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const POP = Easing.spring({ damping: 11 });
export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
