import { CheckCircle2, Flag, ShieldAlert, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { EmptyState } from "@/components/common/empty-state";
import { flaggedListings } from "@/mocks/admin";
import { items } from "@/mocks/items";
import { getUserById } from "@/mocks/users";
import { toast } from "sonner";

export default function AdminIndexPage() {
  const openFlags = flaggedListings.filter((f) => f.status === "open");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <PageHeader title="Moderation queue" description="AI-assisted review of flagged listings." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Open flags" value={String(openFlags.length)} icon={<Flag className="h-6 w-6" />} tone="terracotta" />
        <StatCard label="Reviewed today" value="12" icon={<CheckCircle2 className="h-6 w-6" />} tone="forest" />
        <StatCard label="Listings live" value={String(items.length)} icon={<ShieldAlert className="h-6 w-6" />} tone="muted" />
        <StatCard label="Auto-approved" value="94%" icon={<CheckCircle2 className="h-6 w-6" />} tone="forest" />
      </div>

      <div className="space-y-4">
        {openFlags.length > 0 ? (
          openFlags.map((flag) => {
            const item = items.find((i) => i.id === flag.itemId);
            const seller = getUserById(item?.sellerId ?? "");
            const severityClass = {
              low: "bg-primary/10 text-primary",
              medium: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
              high: "bg-terracotta/15 text-terracotta",
            }[flag.severity];

            return (
              <Card key={flag.id} className="rounded-2xl border-border bg-card shadow-card">
                <CardContent className="p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-4">
                      <img src={item?.photos[0]} alt={item?.title} className="h-20 w-20 rounded-xl object-cover" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-semibold text-foreground">{item?.title}</h3>
                          <Badge variant="outline" className={`font-medium ${severityClass}`}>{flag.severity} · {flag.confidence}%</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">Listed by {seller?.name} · {item?.location}</p>
                        <p className="mt-2 max-w-xl text-sm text-foreground">{flag.reason}</p>
                        <p className="mt-1 text-xs text-muted-foreground">Flagged {new Date(flag.submittedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 sm:flex-col">
                      <Button size="sm" variant="outline" className="rounded-xl" onClick={() => toast(`Approved ${item?.title} (mock)`)}>
                        <CheckCircle2 className="mr-1.5 h-4 w-4" /> Approve
                      </Button>
                      <Button size="sm" variant="destructive" className="rounded-xl" onClick={() => toast(`Rejected ${item?.title} (mock)`)}>
                        <XCircle className="mr-1.5 h-4 w-4" /> Reject
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (<EmptyState title="Queue clear" description="No open flags right now." />)}
      </div>
    </div>
  );
}
