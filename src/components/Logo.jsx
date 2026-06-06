export default function Logo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#F5D485" />
          <stop offset="50%" stopColor="#C9A84C" />
          <stop offset="100%" stopColor="#A07830" />
        </linearGradient>
      </defs>
      {/* Crown shape */}
      <path
        d="M8 44 L14 22 L22 34 L32 14 L42 34 L50 22 L56 44 Z"
        fill="url(#goldGrad)"
        stroke="#F5D485"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {/* Base */}
      <rect x="8" y="44" width="48" height="6" fill="url(#goldGrad)" />
      {/* Jewels */}
      <circle cx="14" cy="22" r="1.8" fill="#0A0A0A" />
      <circle cx="32" cy="14" r="2.2" fill="#0A0A0A" />
      <circle cx="50" cy="22" r="1.8" fill="#0A0A0A" />
    </svg>
  )
}
