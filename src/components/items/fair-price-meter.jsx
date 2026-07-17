import { useState } from "react";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
function FairPriceMeter({ item, size = "md", className }) {
  const [expanded, setExpanded] = useState(false);
  const { min, max, confidence } = item.aiSuggested;
  const listed = item.listedPoints;
  const range = max - min;
  const leftPct = range === 0 ? 0 : (Math.min(listed, min) - min + range * 0.5) / (range * 1.5) * 100;
  const markerPct = Math.min(Math.max(leftPct, 0), 100);
  const fair = listed >= min && listed <= max;
  return <div
    className={cn(
      "rounded-2xl border border-border bg-card p-4 shadow-card",
      size === "md" ? "p-5" : "p-4",
      className
    )}
  >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className={cn("text-primary", size === "md" ? "h-5 w-5" : "h-4 w-4")} />
          <h4 className={cn("font-display font-semibold", size === "md" ? "text-lg" : "text-base")}>
            Fair Price Meter
          </h4>
        </div>
        <span
    className={cn(
      "rounded-full px-2.5 py-1 text-xs font-semibold",
      fair ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-terracotta/15 text-terracotta"
    )}
  >
          {confidence}% confidence
        </span>
      </div>

      <div className="mt-4">
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
    className="absolute h-full rounded-full bg-gradient-to-r from-primary via-sage to-terracotta opacity-80"
    style={{ left: "10%", width: "80%" }}
  />
          <div
    className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-background bg-foreground shadow-md"
    style={{ left: `calc(${markerPct}% - 10px)` }}
  />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>{min} pts</span>
          <span>{max} pts</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Listed at <span className="font-semibold text-foreground">{listed} pts</span>
        </p>
        <Button
    variant="ghost"
    size="sm"
    onClick={() => setExpanded((v) => !v)}
    className="h-8 gap-1 text-xs text-primary"
  >
          {expanded ? "Hide" : "Why this range"}
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </Button>
      </div>

      {expanded && <div className="mt-3 rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">AI reasoning (mock):</p>
          <ul className="mt-1 list-inside list-disc space-y-0.5">
            {item.aiSuggested.reasoning.map((reason) => <li key={reason}>{reason}</li>)}
            {item.originalPrice && <li>Original purchase price (${item.originalPrice}) contributes to valuation.</li>}
            {item.invoiceProvided && <li>Invoice provided boosts buyer confidence.</li>}
            {item.purchaseYear && <li>
                Age ({(/* @__PURE__ */ new Date()).getFullYear() - item.purchaseYear} years) factored into depreciation.
              </li>}
          </ul>
        </div>}
    </div>;
}
export {
  FairPriceMeter
};
