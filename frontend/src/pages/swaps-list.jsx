import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/empty-state";
import { getSwapsForUser } from "@/mocks/swaps";
import { items } from "@/mocks/items";
import { currentUser, getUserById } from "@/mocks/users";

const statusConfig = {
  requested: { label: "Requested", icon: Clock, color: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300" },
  accepted: { label: "Accepted", icon: CheckCircle2, color: "bg-primary/10 text-primary" },
  declined: { label: "Declined", icon: XCircle, color: "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400" },
  "handoff-pending": { label: "Handoff pending", icon: Clock, color: "bg-accent/10 text-accent" },
  completed: { label: "Completed", icon: CheckCircle2, color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400" },
};

function SwapRow({ swap }) {
  const item = items.find((i) => i.id === swap.itemId);
  const otherUser = getUserById(swap.requesterId === currentUser.id ? swap.ownerId : swap.requesterId);
  const status = statusConfig[swap.status];
  const Icon = status.icon;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <img src={item?.photos[0]} alt={item?.title} className="h-16 w-16 rounded-xl object-cover" />
        <div>
          <p className="font-display font-semibold text-foreground">{item?.title}</p>
          <p className="text-sm text-muted-foreground">
            {swap.requesterId === currentUser.id ? "You requested from" : "Request from"} {otherUser?.name} · {swap.pointsUsed} pts
          </p>
          <Badge variant="outline" className={`mt-2 gap-1 font-medium ${status.color}`}>
            <Icon className="h-3.5 w-3.5" />
            {status.label}
          </Badge>
        </div>
      </div>
      <Button size="sm" asChild>
        <Link to={`/swaps/${swap.id}`}>View chat <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
      </Button>
    </div>
  );
}

export default function SwapsListPage() {
  const mySwaps = getSwapsForUser(currentUser.id);
  const active = mySwaps.filter((s) => s.status !== "completed" && s.status !== "cancelled");
  const completed = mySwaps.filter((s) => s.status === "completed");

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="My swaps" description="Track requests, messages, and handoffs." />

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="rounded-xl bg-muted">
          <TabsTrigger value="active" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Active ({active.length})</TabsTrigger>
          <TabsTrigger value="completed" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-6 space-y-4">
          {active.length > 0 ? (
            active.map((swap) => <SwapRow key={swap.id} swap={swap} />)
          ) : (
            <EmptyState title="No active swaps" description="Browse items and request a swap to get started." action={<Button asChild><Link to="/browse">Browse items</Link></Button>} />
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-6 space-y-4">
          {completed.length > 0 ? (
            completed.map((swap) => <SwapRow key={swap.id} swap={swap} />)
          ) : (
            <EmptyState title="No completed swaps" description="Completed swaps will appear here." />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
