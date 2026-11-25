export function SteamOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden"
    >
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="none"
        className="h-full w-full opacity-75"
      >
        <defs>
          <filter id="freva-steam-turbulence" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.042"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="16"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <linearGradient id="steamGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#F9F7F2" stopOpacity="0" />
            <stop offset="40%" stopColor="#F9F7F2" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#F9F7F2" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g filter="url(#freva-steam-turbulence)">
          <path
            d="M115,215 C95,165 140,125 118,72 C102,38 122,12 136,0"
            stroke="url(#steamGrad)"
            strokeWidth="22"
            strokeLinecap="round"
            fill="none"
            className="steam-plume-1"
          />
          <path
            d="M210,218 C232,168 188,122 214,68 C228,38 206,15 196,0"
            stroke="url(#steamGrad)"
            strokeWidth="26"
            strokeLinecap="round"
            fill="none"
            className="steam-plume-2"
          />
          <path
            d="M292,215 C274,172 314,134 294,82 C282,48 300,18 312,0"
            stroke="url(#steamGrad)"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
            className="steam-plume-3"
          />
        </g>
      </svg>
    </div>
  );
}
