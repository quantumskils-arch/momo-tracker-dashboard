import { getSummary } from "@/lib/api";
import SummaryCard from "@/components/SummaryCard";
import CategoryBreakdown from "@/components/CategoryBreakdown";
import TrendStrip from "@/components/TrendStrip";
import BudgetGauges from "@/components/BudgetGauges";
import TransactionList from "@/components/TransactionList";
import EmptyState from "@/components/EmptyState";
import { DemoBanner, ErrorBanner, NotConfiguredBanner } from "@/components/StatusBanner";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const result = await getSummary(token);

  if (result.status === "not-configured") {
    return (
      <main className="min-h-screen bg-counter">
        <NotConfiguredBanner />
        <Shell>
          <EmptyState />
        </Shell>
      </main>
    );
  }

  if (result.status === "error") {
    return (
      <main className="min-h-screen bg-counter">
        <ErrorBanner message={result.message} />
        <Shell>
          <EmptyState />
        </Shell>
      </main>
    );
  }

  const { data } = result;
  const hasTransactions = data.transactions.length > 0;

  return (
    <main className="min-h-screen bg-counter">
      {result.status === "demo" && <DemoBanner />}
      <Shell>
        <SummaryCard summary={data} />
        {hasTransactions ? (
          <>
            <CategoryBreakdown categories={data.categories} />
            <TrendStrip trend={data.trend} />
            <BudgetGauges budgets={data.budgets} />
            <TransactionList transactions={data.transactions} />
          </>
        ) : (
          <EmptyState />
        )}
      </Shell>
    </main>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md space-y-4 px-4 py-6">
      {children}
      <p className="pb-4 text-center font-mono text-[11px] text-paperdim/60">
        Your data, only visible with this link. Text DELETE MY DATA on WhatsApp anytime.
      </p>
    </div>
  );
}
