import { Link } from "react-router-dom";
import { ArrowRight, Coins, Leaf, Package, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "@/components/common/stat-card";
import { ProfileSummary } from "@/components/trust/profile-summary";
import { ItemCard } from "@/components/items/item-card";
import { EmptyState } from "@/components/common/empty-state";
import { currentUser } from "@/mocks/users";
import { items, getItemsBySeller } from "@/mocks/items";
import { getSwapsForUser } from "@/mocks/swaps";
import { currentUserImpact } from "@/mocks/sustainability";

export default function DashboardPage() {
  const myItems = getItemsBySeller(currentUser.id);
  const mySwaps = getSwapsForUser(currentUser.id);
  const incoming = mySwaps.filter((s) => s.ownerId === currentUser.id && s.status === "requested");
  const outgoing = mySwaps.filter((s) => s.requesterId === currentUser.id);
  const completed = mySwaps.filter((s) => s.status === "completed");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <ProfileSummary user={currentUser} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Points balance" value={currentUser.pointsBalance.toLocaleString()} subtext={`${currentUser.pointsExpiringSoon} expiring soon`} icon={<Coins className="h-6 w-6" />} tone="forest" />
        <StatCard label="Active listings" value={String(myItems.length)} subtext="2 pending swaps" icon={<Package className="h-6 w-6" />} tone="terracotta" />
        <StatCard label="Swaps completed" value={String(completed.length)} subtext="1 this month" icon={<RefreshCw className="h-6 w-6" />} tone="muted" />
        <StatCard label="CO₂ avoided" value={`${currentUserImpact.co2KgAvoided} kg`} subtext="This year" icon={<Leaf className="h-6 w-6" />} tone="forest" />
      </div>

      <Tabs defaultValue="listings" className="w-full">
        <TabsList className="rounded-xl bg-muted">
          <TabsTrigger value="listings" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">My Listings</TabsTrigger>
          <TabsTrigger value="incoming" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Incoming ({incoming.length})</TabsTrigger>
          <TabsTrigger value="outgoing" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Outgoing</TabsTrigger>
          <TabsTrigger value="history" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">History</TabsTrigger>
        </TabsList>

        <TabsContent value="listings" className="mt-6">
          {myItems.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{myItems.map((item) => (<ItemCard key={item.id} item={item} />))}</div>
          ) : (
            <EmptyState title="No listings yet" description="List your first item to start swapping." action={<Button asChild><Link to="/add-item">List an item</Link></Button>} />
          )}
        </TabsContent>

        <TabsContent value="incoming" className="mt-6">
          {incoming.length > 0 ? (
            <div className="space-y-3">
              {incoming.map((swap) => {
                const item = items.find((i) => i.id === swap.itemId);
                return (
                  <div key={swap.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-card">
                    <div>
                      <p className="font-medium text-foreground">Swap request for {item?.title}</p>
                      <p className="text-sm text-muted-foreground">{swap.pointsUsed} points offered</p>
                    </div>
                    <Button size="sm" asChild><Link to={`/swaps/${swap.id}`}>Review <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link></Button>
                  </div>
                );
              })}
            </div>
          ) : (<EmptyState title="No incoming requests" description="When someone requests your items, they'll appear here." />)}
        </TabsContent>

        <TabsContent value="outgoing" className="mt-6">
          {outgoing.length > 0 ? (
            <div className="space-y-3">
              {outgoing.map((swap) => {
                const item = items.find((i) => i.id === swap.itemId);
                return (
                  <div key={swap.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-card">
                    <div>
                      <p className="font-medium text-foreground">You requested {item?.title}</p>
                      <p className="text-sm text-muted-foreground">Status: {swap.status}</p>
                    </div>
                    <Button size="sm" variant="outline" asChild><Link to={`/swaps/${swap.id}`}>View</Link></Button>
                  </div>
                );
              })}
            </div>
          ) : (<EmptyState title="No outgoing requests" description="Browse items and request a swap to get started." />)}
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          {completed.length > 0 ? (
            <div className="space-y-3">
              {completed.map((swap) => {
                const item = items.find((i) => i.id === swap.itemId);
                return (
                  <div key={swap.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-card">
                    <div>
                      <p className="font-medium text-foreground">{item?.title}</p>
                      <p className="text-sm text-muted-foreground">Completed · {swap.pointsUsed} pts</p>
                    </div>
                    <Button size="sm" variant="ghost">Leave review</Button>
                  </div>
                );
              })}
            </div>
          ) : (<EmptyState title="No completed swaps yet" description="Your swap history will appear here." />)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
