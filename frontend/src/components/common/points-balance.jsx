import { Coins } from "lucide-react";
import { cn } from "@/lib/utils";
function PointsBalance({ balance, className }) {
  return <div
    className={cn(
      "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium shadow-card",
      className
    )}
  >
      <Coins className="h-4 w-4 text-primary" />
      <span className="text-foreground">{balance.toLocaleString()} pts</span>
    </div>;
}
export {
  PointsBalance
};
