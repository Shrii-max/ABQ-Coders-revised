import { Link, useParams } from "react-router-dom";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { ProfileSummary } from "@/components/trust/profile-summary";
import { TrustBreakdown } from "@/components/trust/trust-breakdown";
import { ItemCard } from "@/components/items/item-card";
import { EmptyState } from "@/components/common/empty-state";
import { getUserById, getReviewsForUser } from "@/mocks/users";
import { getItemsBySeller } from "@/mocks/items";

export default function TrustProfilePage() {
  const { userId } = useParams();
  const user = getUserById(userId);

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-display text-2xl font-semibold text-foreground">User not found</h1>
        <Button className="mt-4" asChild><Link to="/browse">Browse items</Link></Button>
      </div>
    );
  }

  const listings = getItemsBySeller(user.id);
  const reviews = getReviewsForUser(user.id);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <ProfileSummary user={user} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-2xl border-border bg-card shadow-card lg:col-span-1">
          <CardContent className="p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">Trust breakdown</h2>
            <div className="mt-4"><TrustBreakdown trust={user.trust} /></div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <Tabs defaultValue="reviews" className="w-full">
            <TabsList className="rounded-xl bg-muted">
              <TabsTrigger value="reviews" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Reviews ({reviews.length})</TabsTrigger>
              <TabsTrigger value="listings" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Listings ({listings.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="reviews" className="mt-6">
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => {
                    const author = getUserById(review.authorId);
                    return (
                      <Card key={review.id} className="rounded-2xl border-border bg-card shadow-card">
                        <CardContent className="p-5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <img src={author?.avatar} alt={author?.name} className="h-8 w-8 rounded-full object-cover" />
                              <span className="text-sm font-medium text-foreground">{author?.name}</span>
                            </div>
                            <div className="flex items-center gap-1 text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-current" : ""}`} />
                              ))}
                            </div>
                          </div>
                          <p className="mt-3 text-sm text-muted-foreground">{review.text}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              ) : (<EmptyState title="No reviews yet" description="This user hasn't received any reviews." />)}
            </TabsContent>

            <TabsContent value="listings" className="mt-6">
              {listings.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {listings.map((item) => (<ItemCard key={item.id} item={item} />))}
                </div>
              ) : (<EmptyState title="No listings" description="This user hasn't listed any items yet." />)}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
