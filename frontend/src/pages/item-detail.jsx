import { Link, useParams } from "react-router-dom";
import { MapPin, MessageCircle, Repeat2, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ItemGallery } from "@/components/items/item-gallery";
import { FairPriceMeter } from "@/components/items/fair-price-meter";
import { ConditionRubric } from "@/components/items/condition-rubric";
import { AvailabilityBadge } from "@/components/items/availability-badge";
import { TrustScoreBadge } from "@/components/trust/trust-score-badge";
import { ItemCard } from "@/components/items/item-card";
import { getItemById, items } from "@/mocks/items";
import { getUserById } from "@/mocks/users";
import { toast } from "sonner";

export default function ItemDetailPage() {
  const { itemId } = useParams();
  const item = getItemById(itemId);

  if (!item) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader variant="app" />
        <main className="flex flex-1 items-center justify-center px-4">
          <div className="text-center">
            <h1 className="font-display text-3xl font-semibold text-foreground">Item not found</h1>
            <p className="mt-2 text-muted-foreground">This listing may have been swapped or removed.</p>
            <Button className="mt-6" asChild><Link to="/browse">Browse items</Link></Button>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const seller = getUserById(item.sellerId);
  const similar = items.filter((i) => i.category === item.category && i.id !== item.id).slice(0, 4);

  const defaultRubric = [
    { id: "no-stains", label: "No visible stains", checked: item.condition !== "fair" && item.condition !== "well-loved" },
    { id: "no-holes", label: "No holes or tears", checked: item.condition !== "well-loved" },
    { id: "no-pilling", label: "Minimal pilling", checked: item.condition === "new" || item.condition === "like-new" },
    { id: "color-true", label: "Color true to photos", checked: true },
    { id: "zippers-buttons", label: "Zippers and buttons functional", checked: true },
    { id: "odor-free", label: "Clean / odor-free", checked: true },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader variant="app" />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <ItemGallery photos={item.photos} title={item.title} />

            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <AvailabilityBadge status={item.availabilityStatus} />
                  {item.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="rounded-full bg-muted text-muted-foreground">{tag}</Badge>
                  ))}
                </div>
                <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">{item.title}</h1>
                <p className="mt-1 text-muted-foreground">
                  {item.brand} · {item.size} · {item.condition.replace("-", " ")} ·{" "}
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {item.location}</span>
                </p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold text-foreground">{item.listedPoints} pts</span>
                {item.listedCash && (<span className="text-lg text-muted-foreground">or ${item.listedCash}</span>)}
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
                <img src={seller?.avatar} alt={seller?.name} className="h-12 w-12 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{seller?.name}</p>
                  <p className="text-xs text-muted-foreground">{seller?.community}</p>
                </div>
                {seller && <TrustScoreBadge trust={seller.trust} size="md" />}
              </div>

              <FairPriceMeter item={item} />

              <div className="grid grid-cols-2 gap-3">
                <Button size="lg" className="rounded-xl" onClick={() => toast("Swap request stub")}>
                  <Repeat2 className="mr-2 h-5 w-5" /> Swap Request
                </Button>
                <Button size="lg" variant="secondary" className="rounded-xl" onClick={() => toast("Redeem via points stub")}>
                  <Tag className="mr-2 h-5 w-5" /> Redeem via Points
                </Button>
              </div>
              <Button size="lg" variant="outline" className="w-full rounded-xl" onClick={() => toast("Message stub")}>
                <MessageCircle className="mr-2 h-5 w-5" /> Message {seller?.name.split(" ")[0]}
              </Button>

              <Separator />

              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Condition check</h3>
                <ConditionRubric items={defaultRubric} className="mt-3" />
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Description</h3>
                <p className="mt-2 whitespace-pre-line text-muted-foreground">{item.description}</p>
              </div>
            </div>
          </div>

          {similar.length > 0 && (
            <section className="mt-16">
              <h2 className="font-display text-2xl font-semibold text-foreground">Similar items</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {similar.map((i) => (<ItemCard key={i.id} item={i} />))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
