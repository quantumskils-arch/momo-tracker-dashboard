const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+256 748 556140";

export default function EmptyState() {
  return (
    <section className="torn-edge paper-grain bg-paper rounded-b-sm px-6 pb-8 pt-6 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-inkfade">
        Nothing logged yet
      </p>
      <h2 className="mt-3 font-display text-xl font-semibold text-ink">
        Forward your first MoMo SMS
      </h2>
      <p className="mx-auto mt-2 max-w-xs text-sm text-inkfade">
        Send any MTN or Airtel Mobile Money confirmation message to{" "}
        <span className="font-mono text-ink">{WHATSAPP_NUMBER}</span> on WhatsApp.
        It shows up here within seconds.
      </p>
      <p className="mt-4 font-mono text-[11px] text-inkfade">
        We never ask for your PIN.
      </p>
    </section>
  );
}
