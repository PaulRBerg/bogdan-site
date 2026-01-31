type BananaLogoProps = {
  className?: string;
  size?: number;
};

export function BananaLogo({ className = "", size = 120 }: BananaLogoProps) {
  return (
    <svg
      className={`animate-spin-slow ${className}`}
      fill="none"
      height={size}
      viewBox="0 0 100 100"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Banana curved body */}
      <path
        d="M20 70
           Q 15 50, 30 35
           Q 45 20, 70 15
           Q 85 12, 90 18
           Q 92 22, 88 25
           Q 75 28, 60 38
           Q 40 52, 32 72
           Q 28 82, 22 78
           Q 18 75, 20 70Z"
        fill="#FFE135"
        stroke="#D4A800"
        strokeWidth="2"
      />
      {/* Inner curve highlight */}
      <path
        d="M30 65 Q 35 50, 50 40 Q 65 30, 82 24"
        fill="none"
        stroke="#FFF59D"
        strokeLinecap="round"
        strokeWidth="6"
      />
      {/* Stem */}
      <path
        d="M88 20 Q 93 15, 92 10 Q 91 8, 88 10 Q 85 12, 88 20Z"
        fill="#5D4037"
        stroke="#4E342E"
        strokeWidth="1"
      />
      {/* Bottom tip */}
      <ellipse cx="21" cy="74" fill="#5D4037" rx="3" ry="5" transform="rotate(-30 21 74)" />
      {/* Cute face */}
      <circle cx="52" cy="42" fill="#333" r="3" />
      <circle cx="66" cy="34" fill="#333" r="3" />
      <circle cx="53" cy="41" fill="#FFF" r="1" />
      <circle cx="67" cy="33" fill="#FFF" r="1" />
      {/* Smile */}
      <path
        d="M54 50 Q 60 56, 68 48"
        fill="none"
        stroke="#333"
        strokeLinecap="round"
        strokeWidth="2"
      />
      {/* Rosy cheeks */}
      <circle cx="48" cy="48" fill="#FFAB91" opacity="0.5" r="3" />
      <circle cx="72" cy="40" fill="#FFAB91" opacity="0.5" r="3" />
    </svg>
  );
}
