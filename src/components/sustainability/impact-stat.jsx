import { cn } from "@/lib/utils";
function ImpactStat({ value, label, icon, tone = "forest", className }) {
  const toneClasses = {
    forest: "bg-primary/10 text-primary",
    terracotta: "bg-accent/10 text-accent",
    ocean: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
  };
  return <div className={cn("rounded-2xl border border-border bg-card p-5 text-center shadow-card", className)}>
      <div className={cn("mx-auto flex h-14 w-14 items-center justify-center rounded-2xl", toneClasses[tone])}>
        {icon}
      </div>
      <p className="mt-4 font-display text-3xl font-bold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>;
}
export {
  ImpactStat
};
