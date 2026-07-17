import { MessageSquare, RefreshCw, Star, ThumbsUp, UserCheck } from "lucide-react";
import { Progress } from "@/components/ui/progress";
function TrustBreakdown({ trust }) {
  const rows = [
    { icon: Star, label: "Average rating", value: trust.rating, max: 5, suffix: "/5", display: trust.rating.toFixed(1) },
    { icon: RefreshCw, label: "Completed swaps", value: trust.swapCount, max: Math.max(trust.swapCount, 30), suffix: "", display: String(trust.swapCount) },
    { icon: MessageSquare, label: "Response rate", value: trust.responseRate, max: 100, suffix: "%", display: String(trust.responseRate) },
    { icon: ThumbsUp, label: "Community vouches", value: trust.vouches, max: Math.max(trust.vouches, 20), suffix: "", display: String(trust.vouches) }
  ];
  return <div className="space-y-4">
      {rows.map((row) => {
    const Icon = row.icon;
    const pct = Math.min(row.value / row.max * 100, 100);
    return <div key={row.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Icon className="h-4 w-4 text-primary" />
                {row.label}
              </div>
              <span className="font-semibold text-foreground">
                {row.display}
                {row.suffix}
              </span>
            </div>
            <Progress value={pct} className="h-2" />
          </div>;
  })}
      {trust.purchaseVerified && <div className="flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-2 text-sm text-primary">
          <UserCheck className="h-4 w-4" />
          Purchase Verified badge
        </div>}
    </div>;
}
export {
  TrustBreakdown
};
