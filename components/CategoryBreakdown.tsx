import { CategoryTotal } from "@/lib/types";
import { formatUGX } from "@/lib/format";

export default function CategoryBreakdown({ categories }: { categories: CategoryTotal[] }) {
  const sorted = [...categories].sort((a, b) => b.total - a.total);
  const max = sorted[0]?.total || 1;

  return (
    <section className="bg-paper paper-grain rounded-sm px-5 py-5">
      <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
        Where it went
      </h2>
      <ol className="mt-4 space-y-3">
        {sorted.map((cat, i) => (
          <li key={cat.category}>
            <div className="flex items-baseline justify-between font-mono text-sm">
              <span className="text-ink">
                <span className="text-inkfade">{String(i + 1).padStart(2, "0")}</span>{" "}
                {cat.category}
              </span>
              <span className="text-ink">{formatUGX(cat.total)}</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-none bg-paperdim">
              <div
                className="h-full bg-marigold"
                style={{ width: `${Math.max(4, (cat.total / max) * 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
