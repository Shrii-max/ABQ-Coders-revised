import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
function AvailabilityBadge({ status, className }) {
  const config = {
    available: {
      label: "Available",
      icon: CheckCircle2,
      className: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300"
    },
    pending: {
      label: "Pending",
      icon: Clock,
      className: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300"
    },
    swapped: {
      label: "Swapped",
      icon: XCircle,
      className: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-400"
    }
  };
  const { label, icon: Icon, className: badgeClass } = config[status];
  return <Badge variant="outline" className={cn("gap-1 font-medium", badgeClass, className)}>
      <Icon className="h-3.5 w-3.5" />
      {label}
    </Badge>;
}
export {
  AvailabilityBadge
};
