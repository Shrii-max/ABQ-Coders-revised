import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
function TrustScoreBadge({ trust, size = "sm", className }) {
  const color = trust.value >= 90 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : trust.value >= 75 ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300";
  return <Badge variant="outline" className={cn("gap-1 font-medium", size === "md" ? "px-2.5 py-1 text-sm" : "text-xs", color, className)}>
      <ShieldCheck className={cn(size === "md" ? "h-4 w-4" : "h-3 w-3")} />
      {trust.value} Trust
    </Badge>;
}
export {
  TrustScoreBadge
};
