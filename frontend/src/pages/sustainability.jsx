import { Droplets, Info, Leaf, Recycle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { PageHeader } from "@/components/common/page-header";
import { ImpactStat } from "@/components/sustainability/impact-stat";
import { ImpactChart } from "@/components/sustainability/impact-chart";
import { currentUserImpact, communityLeaderboard } from "@/mocks/sustainability";
import { getUserById } from "@/mocks/users";
import { toast } from "sonner";

export default function SustainabilityPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <PageHeader title="Sustainability dashboard" description="See the real-world impact of every swap you make.">
        <Button variant="outline" className="rounded-xl" onClick={() => toast("Share stub")}>
          <Share2 className="mr-2 h-4 w-4" /> Share impact
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ImpactStat value={String(currentUserImpact.itemsReused)} label="Items reused" icon={<Recycle className="h-6 w-6" />} tone="forest" />
        <ImpactStat value={`${currentUserImpact.waterLitersSaved.toLocaleString()} L`} label="Water saved" icon={<Droplets className="h-6 w-6" />} tone="ocean" />
        <ImpactStat value={`${currentUserImpact.co2KgAvoided} kg`} label="CO₂ avoided" icon={<Leaf className="h-6 w-6" />} tone="terracotta" />
        <Card className="rounded-2xl border border-border bg-card p-5 text-center shadow-card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <Info className="h-6 w-6" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">Methodology</p>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="link" size="sm" className="mt-1 h-auto p-0 text-xs text-primary">How we calculate</Button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs rounded-xl">
                <p>Estimates based on WRAP and Ellen MacArthur Foundation averages: ~2,700 L water and ~5.9 kg CO₂ avoided per item reused instead of purchased new.</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </Card>
      </div>

      <Card className="rounded-2xl border-border bg-card shadow-card">
        <CardContent className="p-6">
          <h2 className="font-display text-lg font-semibold text-foreground">Monthly impact</h2>
          <div className="mt-4"><ImpactChart data={currentUserImpact.monthlySeries} /></div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border bg-card shadow-card">
        <CardContent className="p-6">
          <h2 className="font-display text-lg font-semibold text-foreground">Community leaderboard</h2>
          <div className="mt-4 space-y-3">
            {communityLeaderboard.map((entry) => {
              const user = getUserById(entry.userId);
              return (
                <div key={entry.userId} className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">{entry.rank}</span>
                    <img src={user?.avatar} alt={user?.name} className="h-8 w-8 rounded-full object-cover" />
                    <span className="text-sm font-medium text-foreground">{user?.name}</span>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">{entry.items} items · {entry.co2} kg CO₂</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
