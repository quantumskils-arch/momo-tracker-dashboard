import { Transaction } from "@/lib/types";
import { formatUGX, formatShortDate, directionLabel } from "@/lib/format";

export default function TransactionList({ transactions }: { transactions: Transaction[] }) {
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
  );

  return (
    <section className="bg-paper paper-grain rounded-sm px-5 py-5">
      <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
        Recent
      </h2>
      <ul className="mt-4 divide-y divide-dashed divide-line">
        {sorted.map((tx) => {
          const isIn = tx.direction === "received" || tx.direction === "deposit";
          const label = tx.counterparty || directionLabel(tx.direction);
          return (
            <li key={tx.id} className="flex items-baseline gap-2 py-2 font-mono text-sm">
              <span className="w-10 shrink-0 text-[11px] text-inkfade">
                {formatShortDate(tx.occurredAt)}
              </span>
              <span className="shrink-0 truncate text-ink">{label}</span>
              <span className="flex-1 overflow-hidden text-line">
                <span className="block whitespace-nowrap leading-none tracking-[3px]">
                  {".".repeat(80)}
                </span>
              </span>
              <span className={isIn ? "shrink-0 text-moneyin" : "shrink-0 text-ink"}>
                {isIn ? "+" : "−"}{formatUGX(tx.amount)}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
