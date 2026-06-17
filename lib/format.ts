export function formatUGX(amount: number): string {
  const rounded = Math.round(amount);
  return `UGX ${rounded.toLocaleString("en-UG")}`;
}

export function formatSigned(amount: number, direction: "in" | "out"): string {
  const sign = direction === "in" ? "+" : "−";
  return `${sign} ${formatUGX(Math.abs(amount))}`;
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function directionLabel(direction: string): string {
  switch (direction) {
    case "sent":
      return "Sent";
    case "received":
      return "Received";
    case "withdraw":
      return "Withdrawal";
    case "deposit":
      return "Deposit";
    case "payment":
      return "Payment";
    case "airtime":
      return "Airtime";
    case "bundle":
      return "Bundle";
    default:
      return direction;
  }
}
