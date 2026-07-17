import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
const defaultRubric = [
  { id: "no-stains", label: "No visible stains", checked: true },
  { id: "no-holes", label: "No holes or tears", checked: true },
  { id: "no-pilling", label: "Minimal pilling", checked: false },
  { id: "color-true", label: "Color true to photos", checked: true },
  { id: "zippers-buttons", label: "Zippers and buttons functional", checked: true },
  { id: "odor-free", label: "Clean / odor-free", checked: true }
];
function ConditionRubric({
  items = defaultRubric,
  readOnly = true,
  onChange,
  className
}) {
  return <div className={cn("space-y-2", className)}>
      {items.map((item) => <button
    key={item.id}
    type="button"
    disabled={readOnly}
    onClick={() => onChange?.(item.id, !item.checked)}
    className={cn(
      "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors",
      item.checked ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-border bg-card text-foreground hover:bg-accent/5",
      !readOnly && "cursor-pointer"
    )}
  >
          <span className="font-medium">{item.label}</span>
          <span
    className={cn(
      "flex h-6 w-6 items-center justify-center rounded-full",
      item.checked ? "bg-emerald-200 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200" : "bg-muted text-muted-foreground"
    )}
  >
            {item.checked ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
          </span>
        </button>)}
    </div>;
}
export {
  ConditionRubric
};
