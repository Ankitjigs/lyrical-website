/** The note, loop and two strokes from the toolbar icon, without its tile. */
export function LyricalMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="12 12 104 104"
      fill="currentColor"
      style={{
        color: "var(--lyrical-accent)",
        flexShrink: 0,
        pointerEvents: "none",
      }}
    >
      <path
        fillRule="evenodd"
        d="M43 85C50 73 48 50 59 32C69 15 84 11 93 18C106 29 95 54 59 68C58 74 57 79 55 83C70 77 88 85 104 74C109 71 113 77 108 82C91 96 66 84 51 96C46 108 31 116 21 108C10 98 24 78 43 85ZM61 58C79 49 94 31 86 25C78 20 65 38 61 58Z"
      />
      <path d="M53 101C64 94 88 102 104 91C110 87 114 94 108 99C93 110 72 102 57 108C51 110 49 104 53 101Z" />
    </svg>
  );
}
