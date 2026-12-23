export const FoundText: React.FC<{ check: number }> = ({ check }) => (
  <>
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <circle cx="28" cy="28" r="28" fill="#f37338" />
      <path
        d="M16 29l8 8 16-17"
        stroke="#fff"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - check}
      />
    </svg>
    <span>
      Found 5 dishes.
      <br />
      They add up to the printed total.
    </span>
  </>
);
