import { AlertCircle, Info, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
function AiAuditPanel({ audit, className }) {
  const severityIcon = {
    info: Info,
    warning: AlertCircle,
    issue: AlertCircle
  };
  const severityClass = {
    info: "bg-primary/10 text-primary",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    issue: "bg-terracotta/15 text-terracotta"
  };
  return <div className={cn("rounded-2xl border border-border bg-card p-5 shadow-card", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h4 className="font-display text-lg font-semibold">AI Condition Audit</h4>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Condition score</p>
            <p className="font-display text-lg font-bold text-foreground">{audit.overallScore}/100</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Confidence</p>
            <p className="font-display text-lg font-bold text-foreground">{audit.confidence}%</p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {audit.flags.map((flag) => {
    const Icon = severityIcon[flag.severity];
    return <div
      key={flag.label}
      className={cn(
        "flex items-start gap-3 rounded-xl px-4 py-3 text-sm",
        severityClass[flag.severity]
      )}
    >
              <Icon className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-semibold">{flag.label}</p>
                <p className="opacity-90">{flag.detail}</p>
              </div>
            </div>;
  })}
      </div>

      <div className="mt-4 rounded-xl bg-muted/50 p-3">
        <p className="text-xs text-muted-foreground">
          This audit is a recommendation. The seller sets the final listing price and condition description.
        </p>
      </div>
    </div>;
}
export {
  AiAuditPanel
};
