import { MomoSummary } from "./types";
import { sampleSummary } from "./mockData";

export type SummaryResult =
  | { status: "ok"; data: MomoSummary }
  | { status: "demo"; data: MomoSummary }
  | { status: "not-configured" }
  | { status: "error"; message: string };

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "";

export async function getSummary(token: string): Promise<SummaryResult> {
  // The "demo" token always shows the fixed sample data, clearly labelled,
  // so the product can be reviewed and shared before any real backend exists.
  if (token === "demo") {
    return { status: "demo", data: sampleSummary };
  }

  if (!API_BASE) {
    return { status: "not-configured" };
  }

  try {
    const res = await fetch(`${API_BASE}/api/momo-summary/${encodeURIComponent(token)}`, {
      cache: "no-store",
    });

    if (res.status === 404) {
      return { status: "error", message: "We couldn't find a dashboard for this link." };
    }
    if (!res.ok) {
      return { status: "error", message: "Couldn't load your data right now. Try again shortly." };
    }

    const data = (await res.json()) as MomoSummary;
    return { status: "ok", data };
  } catch {
    return { status: "error", message: "Couldn't reach the server. Check your connection and try again." };
  }
}
