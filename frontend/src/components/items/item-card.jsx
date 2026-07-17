import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PriceFairnessBadge } from "./price-fairness-badge";
import { AvailabilityBadge } from "./availability-badge";
import { getUserById } from "@/mocks/users";
function ItemCard({ item }) {
  const seller = getUserById(item.sellerId);
  return <Link to={`/items/${item.id}`}>
      <Card className="group overflow-hidden rounded-2xl border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <img
    src={item.photos[0]}
    alt={item.title}
    loading="lazy"
    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
  />
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            <PriceFairnessBadge item={item} />
            <AvailabilityBadge status={item.availabilityStatus} />
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="line-clamp-1 font-display font-semibold text-foreground">{item.title}</h3>
              <p className="text-xs text-muted-foreground">
                {item.brand} · {item.size} · {item.condition.replace("-", " ")}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display font-bold text-foreground">{item.listedPoints} pts</p>
              {item.listedCash && <p className="text-xs text-muted-foreground">or ${item.listedCash}</p>}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <img
    src={seller?.avatar}
    alt={seller?.name}
    className="h-6 w-6 rounded-full object-cover"
  />
            <span className="text-xs text-muted-foreground">{seller?.name}</span>
            <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {item.location}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>;
}
export {
  ItemCard
};
