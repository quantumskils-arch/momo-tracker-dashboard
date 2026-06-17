const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+256 748 556140";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-counter px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-marigold">
        MoMo Tracker
      </p>
      <h1 className="mt-3 max-w-sm font-display text-3xl font-semibold text-paper">
        See where your Mobile Money actually goes
      </h1>
      <p className="mt-4 max-w-sm text-sm text-paperdim">
        Forward any MTN or Airtel Mobile Money SMS to{" "}
        <span className="font-mono text-paper">{WHATSAPP_NUMBER}</span> on WhatsApp.
        We total it up by category and send you a private link — no app to install,
        no PIN, no bank link.
      </p>
      <a
        href="/d/demo"
        className="mt-7 inline-block bg-marigold px-5 py-2.5 font-mono text-sm font-medium text-counter"
      >
        See a sample dashboard
      </a>
    </main>
  );
}
