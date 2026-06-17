import { BudgetStatus } from "@/lib/types";
import { formatUGX } from "@/lib/format";

export default function BudgetGauges({ budgets }: { budgets: BudgetStatus[] }) {
  if (budgets.length === 0) return null;

  return (
    <section className="bg-paper paper-grain rounded-sm px-5 py-5">
      <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
        Budgets this month
      </h2>
      <ul className="mt-4 space-y-4">
        {budgets.map((b) => {
          const pct = b.limit > 0 ? (b.spent / b.limit) * 100 : 0;
          const tone =
            pct >= 100 ? "bg-moneyout" : pct >= 80 ? "bg-marigold" : "bg-moneyin";
          const toneText =
            pct >= 100 ? "text-moneyout" : pct >= 80 ? "text-marigolddeep" : "text-moneyin";
          return (
            <li key={b.category}>
              <div className="flex items-baseline justify-between font-mono text-sm">
                <span className="text-ink">{b.category}</span>
                <span className={toneText}>
                  {formatUGX(b.spent)} / {formatUGX(b.limit)}
                </span>
              </div>
              <div className="mt-1.5 h-3 w-full overflow-hidden rounded-none border border-ink/15 bg-paperdim">
                <div
                  className={`h-full ${tone}`}
                  style={{ width: `${Math.min(100, pct)}%` }}
                />
              </div>
              {pct >= 100 && (
                <p className="mt-1 font-mono text-[11px] text-moneyout">
                  Over by {formatUGX(b.spent - b.limit)}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
