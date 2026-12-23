// Memperbesar HP dari tepi atasnya, supaya tidak pernah menabrak teks iklan.
export const Camera: React.FC<{
  zoom: number;
  x?: number;
  y?: number;
  originX?: number;
  children: React.ReactNode;
}> = ({ zoom, x = 0, y = 0, originX = 540, children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      transformOrigin: `${originX}px 440px`,
      scale: String(zoom),
      translate: `${x}px ${y}px`,
    }}
  >
    {children}
  </div>
);
