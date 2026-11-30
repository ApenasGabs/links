import type { ReactElement } from "react";

export const DecorativeBackdrop = (): ReactElement => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Top-Left Rainbow & Confetti Cluster (GDG Campinas Linktree Style) */}
      <svg
        className="absolute -top-4 -left-6 w-56 sm:w-72 h-56 sm:h-72 opacity-95"
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-20 130 A 75 75 0 0 1 115 80"
          stroke="rgb(30, 41, 59)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M-15 138 A 67 67 0 0 1 106 88"
          stroke="rgb(239, 68, 68)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M-10 146 A 59 59 0 0 1 97 96"
          stroke="rgb(245, 158, 11)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M-5 154 A 51 51 0 0 1 88 104"
          stroke="rgb(34, 197, 94)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M0 162 A 43 43 0 0 1 79 112"
          stroke="rgb(59, 130, 246)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M5 170 A 35 35 0 0 1 70 120"
          stroke="rgb(168, 85, 247)"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <g transform="translate(155, 18)">
          <circle cx="0" cy="-14" r="11" fill="rgb(250, 204, 21)" />
          <circle cx="13" cy="-4" r="11" fill="rgb(250, 204, 21)" />
          <circle cx="8" cy="12" r="11" fill="rgb(250, 204, 21)" />
          <circle cx="-8" cy="12" r="11" fill="rgb(250, 204, 21)" />
          <circle cx="-13" cy="-4" r="11" fill="rgb(250, 204, 21)" />
          <circle cx="0" cy="0" r="8" fill="rgb(236, 72, 153)" />
        </g>

        <rect
          x="85"
          y="22"
          width="28"
          height="9"
          rx="2"
          transform="rotate(28 85 22)"
          fill="rgb(250, 204, 21)"
        />
        <rect
          x="130"
          y="65"
          width="30"
          height="9"
          rx="2"
          transform="rotate(-14 130 65)"
          fill="rgb(239, 68, 68)"
        />
        <rect
          x="185"
          y="78"
          width="26"
          height="8"
          rx="2"
          transform="rotate(-38 185 78)"
          fill="rgb(120, 53, 15)"
        />
        <rect
          x="148"
          y="112"
          width="28"
          height="9"
          rx="2"
          transform="rotate(-48 148 112)"
          fill="rgb(37, 99, 235)"
        />
        <rect
          x="35"
          y="195"
          width="30"
          height="9"
          rx="2"
          transform="rotate(42 35 195)"
          fill="rgb(56, 189, 248)"
        />
        <rect
          x="220"
          y="10"
          width="28"
          height="9"
          rx="2"
          transform="rotate(-24 220 10)"
          fill="rgb(244, 114, 182)"
        />

        <polygon
          points="18,150 23,162 36,163 26,172 29,184 18,177 7,184 10,172 0,163 13,162"
          fill="rgb(249, 115, 22)"
        />
      </svg>

      {/* Top-Right Festive Cluster */}
      <svg
        className="absolute -top-4 -right-6 w-56 sm:w-72 h-56 sm:h-72 opacity-95"
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="72,22 78,36 93,38 82,48 85,62 72,54 59,62 62,48 51,38 66,36"
          fill="rgb(147, 51, 234)"
        />

        <polygon
          points="232,162 238,176 253,178 242,188 245,202 232,194 219,202 222,188 211,178 226,176"
          fill="rgb(29, 78, 216)"
        />

        <g transform="translate(145, 78) rotate(-14)">
          <path
            d="M32 56 C32 56 4 38 4 18 C4 8 12 2 21 2 C27 2 31 6 32 10 C33 6 37 2 43 2 C52 2 60 8 60 18 C60 38 32 56 32 56 Z"
            fill="rgb(248, 113, 113)"
          />
          <ellipse cx="32" cy="25" rx="16" ry="9" fill="rgb(255, 255, 255)" />
          <circle cx="32" cy="25" r="6" fill="rgb(34, 197, 94)" />
          <circle cx="32" cy="25" r="2.5" fill="rgb(15, 23, 42)" />
        </g>

        <rect
          x="16"
          y="20"
          width="28"
          height="9"
          rx="2"
          transform="rotate(-35 16 20)"
          fill="rgb(249, 115, 22)"
        />
        <rect
          x="118"
          y="8"
          width="9"
          height="26"
          rx="2"
          fill="rgb(239, 68, 68)"
        />
        <rect
          x="132"
          y="46"
          width="32"
          height="10"
          rx="2"
          transform="rotate(-38 132 46)"
          fill="rgb(34, 197, 94)"
        />
        <rect
          x="90"
          y="96"
          width="28"
          height="9"
          rx="2"
          transform="rotate(64 90 96)"
          fill="rgb(56, 189, 248)"
        />
        <rect
          x="140"
          y="145"
          width="28"
          height="8"
          rx="2"
          transform="rotate(-12 140 145)"
          fill="rgb(126, 34, 206)"
        />
        <rect
          x="196"
          y="128"
          width="28"
          height="9"
          rx="2"
          transform="rotate(34 196 128)"
          fill="rgb(34, 197, 94)"
        />
        <rect
          x="222"
          y="218"
          width="30"
          height="9"
          rx="2"
          transform="rotate(30 222 218)"
          fill="rgb(239, 68, 68)"
        />
      </svg>

      {/* Bottom Corner Accents */}
      <svg
        className="absolute -bottom-6 -left-6 w-40 h-40 opacity-90"
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="35" cy="125" r="32" fill="rgb(248, 113, 113)" opacity="0.85" />
        <ellipse cx="35" cy="122" rx="14" ry="8" fill="rgb(255, 255, 255)" />
        <circle cx="35" cy="122" r="5" fill="rgb(34, 197, 94)" />
        <circle cx="35" cy="122" r="2" fill="rgb(15, 23, 42)" />
        <rect
          x="75"
          y="110"
          width="26"
          height="8"
          rx="2"
          transform="rotate(-25 75 110)"
          fill="rgb(250, 204, 21)"
        />
      </svg>

      <svg
        className="absolute -bottom-6 -right-6 w-40 h-40 opacity-90"
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="115,65 121,79 136,81 125,91 128,105 115,97 102,105 105,91 94,81 109,79"
          fill="rgb(244, 114, 182)"
        />
        <path
          d="M95 160 A 55 55 0 0 1 160 105"
          stroke="rgb(239, 68, 68)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M105 160 A 45 45 0 0 1 160 115"
          stroke="rgb(250, 204, 21)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M115 160 A 35 35 0 0 1 160 125"
          stroke="rgb(34, 197, 94)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
