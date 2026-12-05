export default function KYLogo8({ className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="20 20 600 120"
      role="img"
      aria-label="KY.dev"
      className={className}
    >
      <defs>
        <linearGradient id="g8" x1="0" x2="1">
          <stop offset="0" stopColor="#00ff9d" />
          <stop offset="1" stopColor="#00d4ff" />
        </linearGradient>
      </defs>

      <g transform="translate(28,28)">
        <rect x="0" y="0" width="104" height="104" rx="22" fill="#071021" />
        <path
          d="M30 32 L52 52 L30 72"
          stroke="url(#g8)"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M58 72 H78" stroke="url(#g8)" strokeWidth="8" strokeLinecap="round" />
      </g>

      <text
        x="150"
        y="122"
        fontFamily="Space Grotesk, Inter, sans-serif"
        fontSize="112"
        fontWeight="700"
        fill="currentColor"
      >
        KY
        <tspan fill="url(#g8)">.dev</tspan>
      </text>
    </svg>
  );
}
