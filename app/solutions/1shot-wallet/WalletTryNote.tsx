export function WalletTryNote() {
  return (
    <div className="wallet-try-note" aria-hidden="true">
      <span className="wallet-try-note__label">Try it here</span>
      <svg className="wallet-try-note__arrow" viewBox="0 0 96 64" fill="none">
        <path
          d="M86 8C64 14 40 32 18 48"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M30 36L14 54L32 44"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
