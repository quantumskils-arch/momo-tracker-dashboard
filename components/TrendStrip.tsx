import { TrendPoint } from "@/lib/types";
import { formatUGX } from "@/lib/format";

const CHART_HEIGHT = 88;
const BAR_WIDTH = 9;
const GAP = 4;
const GROUP_GAP = 22;

export default function TrendStrip({ trend }: { trend: TrendPoint[] }) {
  const max = Math.max(1, ...trend.flatMap((t) => [t.in, t.out]));
  const groupWidth = BAR_WIDTH * 2 + GAP;
  const width = trend.length * groupWidth + (trend.length - 1) * GROUP_GAP + 16;

  return (
    <section className="bg-paper paper-grain rounded-sm px-5 py-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
          Weekly trend
        </h2>
        <div className="flex gap-3 font-mono text-[11px] text-inkfade">
          <span><span className="text-moneyin">■</span> in</span>
          <span><span className="text-moneyout">■</span> out</span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${CHART_HEIGHT + 24}`}
          width={width}
          height={CHART_HEIGHT + 24}
          className="min-w-full"
        >
          <line
            x1="0" y1={CHART_HEIGHT} x2={width} y2={CHART_HEIGHT}
            stroke="#BFB29A" strokeDasharray="3 3" strokeWidth="1"
          />
          {trend.map((point, i) => {
            const x = 8 + i * (groupWidth + GROUP_GAP);
            const inH = (point.in / max) * (CHART_HEIGHT - 6);
            const outH = (point.out / max) * (CHART_HEIGHT - 6);
            return (
              <g key={point.weekStart}>
                <rect
                  x={x} y={CHART_HEIGHT - inH}
                  width={BAR_WIDTH} height={inH}
                  fill="#2E8B6E"
                />
                <rect
                  x={x + BAR_WIDTH + GAP} y={CHART_HEIGHT - outH}
                  width={BAR_WIDTH} height={outH}
                  fill="#C2542F"
                />
                <text
                  x={x + (BAR_WIDTH * 2 + GAP) / 2}
                  y={CHART_HEIGHT + 16}
                  textAnchor="middle"
                  className="fill-inkfade"
                  style={{ font: "10px var(--font-mono)" }}
                >
                  {point.weekLabel.split("–")[0].trim()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 font-mono text-[11px] text-inkfade">
        Peak week out: {formatUGX(Math.max(...trend.map((t) => t.out)))}
      </p>
    </section>
  );
}
