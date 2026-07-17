import { cn } from "@/lib/utils";
function StatCard({ label, value, subtext, icon, tone = "default", className }) {
  const toneClasses = {
    default: "bg-card text-foreground",
    forest: "bg-primary/10 text-primary",
    terracotta: "bg-accent/10 text-accent",
    muted: "bg-muted text-muted-foreground"
  };
  return <div
    className={cn(
      "flex items-start gap-4 rounded-2xl border border-border p-5 shadow-card transition-transform hover:-translate-y-0.5",
      className
    )}
  >
      <div
    className={cn(
      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
      toneClasses[tone]
    )}
  >
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight text-foreground">{value}</p>
        {subtext && <p className="mt-0.5 text-xs text-muted-foreground">{subtext}</p>}
      </div>
    </div>;
}
export {
  StatCard
};
