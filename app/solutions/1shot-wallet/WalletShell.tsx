/**
 * Static shell matching the live wallet's layout so the iframe can swap in
 * without a structural jump. Chrome that is known ahead of time (product name,
 * tagline) renders as real text; dynamic regions render as sized surfaces.
 */
export function WalletShell({
  productName,
  tagline,
}: {
  productName: string;
  tagline: string;
}) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col bg-[var(--color-page)] px-6 pb-7 pt-8"
    >
      <div className="mb-8 flex items-center gap-3">
        <div className="size-10 shrink-0 rounded-xl bg-[var(--color-surface-brand-strong)]" />
        <div className="min-w-0">
          <p className="truncate font-headline text-sm font-semibold text-[var(--color-text-primary)]">
            {productName}
          </p>
          <p className="truncate text-xs text-[var(--color-text-muted)]">
            {tagline}
          </p>
        </div>
      </div>
      <div className="mb-3 h-3 w-20 rounded-full bg-[var(--color-surface-brand-strong)]" />
      <div className="mb-8 h-10 w-40 rounded-xl bg-[var(--color-surface-neutral)]" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-24 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-brand)]" />
        <div className="h-24 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-neutral)]" />
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-14 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]" />
        <div className="h-14 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]" />
        <div className="h-14 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]" />
      </div>
      <div className="mt-auto h-12 rounded-xl bg-[var(--color-surface-brand-strong)]" />
    </div>
  );
}
