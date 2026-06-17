import { MomoSummary } from "@/lib/types";
import { formatUGX } from "@/lib/format";

export default function SummaryCard({ summary }: { summary: MomoSummary }) {
  const { totals, period, phoneMasked } = summary;
  const netPositive = totals.net >= 0;

  return (
    <div className="torn-edge paper-grain bg-paper rounded-b-sm px-6 pb-7 pt-5 shadow-[0_18px_30px_-12px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-inkfade">
        <span>MoMo Tracker</span>
        <span>{phoneMasked}</span>
      </div>

      <div className="mt-4 text-xs font-mono text-inkfade">
        {formatRange(period.start, period.end)}
      </div>

      <div className="mt-1 flex items-baseline gap-3">
        <span className="font-mono text-4xl font-medium text-ink">
          {formatUGX(totals.out)}
        </span>
        <span className="text-sm text-inkfade">spent</span>
      </div>

      <div className="mt-3 flex items-center gap-5 border-t border-dashed border-line pt-3 font-mono text-sm">
        <span className="text-moneyin">+{formatUGX(totals.in)} in</span>
        <span className={netPositive ? "text-moneyin" : "text-moneyout"}>
          {netPositive ? "+" : "−"}{formatUGX(Math.abs(totals.net))} net
        </span>
      </div>
    </div>
  );
}

function formatRange(startIso: string, endIso: string): string {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  return `${start.toLocaleDateString("en-GB", opts)} – ${end.toLocaleDateString("en-GB", opts)}`;
}
