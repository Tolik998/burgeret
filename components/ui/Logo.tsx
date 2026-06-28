/** Bold text/badge wordmark logo in the brand's orange/black palette. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span
      className={`flex select-none items-center gap-2 ${className}`}
      aria-label="Burger.et"
    >
      <span className="relative inline-flex h-9 items-center justify-center rounded-lg bg-orange px-2 shadow-[3px_3px_0_0_#0A0A0A] sm:h-10">
        <span className="font-brand text-lg leading-none text-ink sm:text-xl">
          🍔
        </span>
      </span>
      <span className="font-brand text-2xl leading-none tracking-wide text-cream sm:text-3xl">
        Burger<span className="text-orange">.et</span>
      </span>
    </span>
  );
}
