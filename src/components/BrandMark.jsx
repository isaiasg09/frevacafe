export function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        aria-hidden="true"
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface ring-1 ring-accent-soft/70 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)]"
      >
        <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none">
          <path
            d="M8.5 15.5h13.5v6.4a6.75 6.75 0 0 1-13.5 0v-6.4Z"
            fill="#2C241B"
          />
          <path
            d="M22 17.5h2.6a2.9 2.9 0 0 1 0 5.8H22"
            stroke="#2C241B"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M12.5 12c0-1.7 1.6-2.3 1.6-4M16.8 11.5c0-2 1.8-2.6 1.8-4.5"
            stroke="#A87F5F"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7 29.5h17"
            stroke="#A87F5F"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight text-ink">
          Freva Café
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-normal uppercase tracking-[0.22em] text-ink-muted">
            Encruzilhada · Recife
          </span>
        )}
      </span>
    </span>
  );
}
