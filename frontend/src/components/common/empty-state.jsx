import { PackageOpen } from "lucide-react";
import { cn } from "@/lib/utils";
function EmptyState({
  title = "Nothing here yet",
  description = "Check back later or try adjusting your filters.",
  icon,
  action,
  className
}) {
  return <div
    className={cn(
      "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-8 text-center shadow-card",
      className
    )}
  >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
        {icon ?? <PackageOpen className="h-7 w-7" />}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>;
}
export {
  EmptyState
};
