export type Direction =
  | "sent"
  | "received"
  | "withdraw"
  | "deposit"
  | "payment"
  | "airtime"
  | "bundle";

export interface Transaction {
  id: string;
  occurredAt: string; // ISO date
  direction: Direction;
  amount: number;
  counterparty: string | null;
  category: string;
}

export interface CategoryTotal {
  category: string;
  total: number;
  count: number;
}

export interface TrendPoint {
  weekLabel: string; // e.g. "Jun 1–7"
  weekStart: string; // ISO date
  in: number;
  out: number;
}

export interface BudgetStatus {
  category: string;
  limit: number;
  spent: number;
}

export interface MomoSummary {
  phoneMasked: string; // e.g. "•••• 8421"
  period: { start: string; end: string };
  totals: { in: number; out: number; net: number };
  categories: CategoryTotal[];
  trend: TrendPoint[];
  budgets: BudgetStatus[];
  transactions: Transaction[];
  isSample?: boolean;
}
