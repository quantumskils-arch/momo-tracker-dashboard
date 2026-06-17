import { MomoSummary } from "./types";

// A fixed, realistic 30-day sample so the dashboard can be demoed and
// reviewed before the live Oracle API endpoint exists. Not randomly
// generated — randomising on every render would cause hydration
// mismatches and makes screenshots inconsistent.
export const sampleSummary: MomoSummary = {
  phoneMasked: "•••• 4417",
  period: { start: "2026-05-18", end: "2026-06-17" },
  totals: { in: 612000, out: 487300, net: 124700 },
  categories: [
    { category: "Transport", total: 96000, count: 24 },
    { category: "Airtime & Bundles", total: 78500, count: 11 },
    { category: "Merchant Payment", total: 142000, count: 9 },
    { category: "Utilities", total: 64800, count: 3 },
    { category: "Transfer Out", total: 75000, count: 5 },
    { category: "Loans & Savings", total: 21000, count: 2 },
    { category: "Other", total: 10000, count: 4 },
  ],
  trend: [
    { weekLabel: "May 18–24", weekStart: "2026-05-18", in: 150000, out: 121000 },
    { weekLabel: "May 25–31", weekStart: "2026-05-25", in: 140000, out: 134200 },
    { weekLabel: "Jun 1–7", weekStart: "2026-06-01", in: 162000, out: 98600 },
    { weekLabel: "Jun 8–14", weekStart: "2026-06-08", in: 160000, out: 133500 },
  ],
  budgets: [
    { category: "Transport", limit: 100000, spent: 96000 },
    { category: "Airtime & Bundles", limit: 60000, spent: 78500 },
    { category: "Merchant Payment", limit: 150000, spent: 142000 },
  ],
  transactions: [
    { id: "t1", occurredAt: "2026-06-17T07:12:00Z", direction: "sent", amount: 5000, counterparty: "SafeBoda", category: "Transport" },
    { id: "t2", occurredAt: "2026-06-16T19:40:00Z", direction: "payment", amount: 24000, counterparty: "Shoprite Lugogo", category: "Merchant Payment" },
    { id: "t3", occurredAt: "2026-06-16T08:05:00Z", direction: "airtime", amount: 5000, counterparty: "MTN Airtime", category: "Airtime & Bundles" },
    { id: "t4", occurredAt: "2026-06-15T20:11:00Z", direction: "payment", amount: 38000, counterparty: "Umeme Yaka", category: "Utilities" },
    { id: "t5", occurredAt: "2026-06-15T13:22:00Z", direction: "sent", amount: 30000, counterparty: "Grace N.", category: "Transfer Out" },
    { id: "t6", occurredAt: "2026-06-14T09:00:00Z", direction: "received", amount: 200000, counterparty: "Employer Ltd", category: "Other" },
    { id: "t7", occurredAt: "2026-06-13T18:47:00Z", direction: "withdraw", amount: 50000, counterparty: "Agent — Kireka", category: "Other" },
    { id: "t8", occurredAt: "2026-06-12T07:30:00Z", direction: "sent", amount: 4000, counterparty: "SafeBoda", category: "Transport" },
  ],
  isSample: true,
};
