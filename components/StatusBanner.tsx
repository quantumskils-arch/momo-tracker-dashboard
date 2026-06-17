export function DemoBanner() {
  return (
    <div className="bg-marigold px-4 py-2 text-center font-mono text-xs font-medium text-counter">
      Sample data — connect your real link once you forward an SMS
    </div>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="bg-moneyout px-4 py-2 text-center font-mono text-xs font-medium text-paper">
      {message}
    </div>
  );
}

export function NotConfiguredBanner() {
  return (
    <div className="bg-counter2 px-4 py-3 text-center font-mono text-xs text-paperdim">
      API not connected yet — set NEXT_PUBLIC_API_BASE.{" "}
      <a href="/d/demo" className="underline text-marigold">
        View a sample dashboard
      </a>
      .
    </div>
  );
}
