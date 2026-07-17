import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
function PriceFairnessBadge({ item, size = "sm", className }) {
  const listed = item.listedPoints;
  const { min, max } = item.aiSuggested;
  let variant = "fair";
  if (listed > max * 1.15) variant = "high";
  if (listed < min * 0.85) variant = "low";
  const config = {
    fair: {
      label: "Fair \u2713",
      icon: CheckCircle2,
      className: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300"
    },
    high: {
      label: "High \u26A0",
      icon: AlertTriangle,
      className: "bg-terracotta/15 text-terracotta border-terracotta/30"
    },
    low: {
      label: "Deal \u2713",
      icon: CheckCircle2,
      className: "bg-primary/10 text-primary border-primary/30"
    }
  };
  const { label, icon: Icon, className: badgeClass } = config[variant];
  return <Badge
    variant="outline"
    className={cn("gap-1 font-medium", size === "md" ? "px-2.5 py-1 text-sm" : "text-xs", badgeClass, className)}
  >
      <Icon className={cn(size === "md" ? "h-4 w-4" : "h-3 w-3")} />
      {label}
    </Badge>;
}
export {
  PriceFairnessBadge
};
