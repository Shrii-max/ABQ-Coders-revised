import { Link } from "react-router-dom";
import { ArrowRight, Leaf, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ItemCard } from "@/components/items/item-card";
import { items } from "@/mocks/items";
import heroImage from "@/assets/hero-clothing-swap.jpg";

export default function LandingPage() {
  const featuredItems = items.slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader variant="public" />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-cream px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                AI-assisted fair pricing
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
                Swap Smarter. <span className="text-accent">Waste Less.</span>
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                CircleRack is a community clothing exchange where students and neighbors swap
                clothes directly or through points — with transparent pricing and trust signals,
                not blind faith.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link to="/auth">Start Swapping</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/browse">Browse Items</Link>
                </Button>
                <Button size="lg" variant="ghost" className="text-foreground" asChild>
                  <Link to="/add-item">List an Item</Link>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Trust scores
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary" />
                  Local handoff
                </span>
                <span className="flex items-center gap-1.5">
                  <Leaf className="h-4 w-4 text-primary" />
                  Track impact
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl" />
              <img
                src={heroImage}
                alt="Two people swapping folded clothes in a bright dorm common room"
                width={1280}
                height={720}
                className="relative rounded-2xl shadow-soft"
              />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                How CircleRack works
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                List, discover, and swap clothes with people near you in three simple steps.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { step: "01", title: "List or browse", text: "Upload photos, set your price, and let our Fair Price Meter suggest a transparent range." },
                { step: "02", title: "Connect & agree", text: "Message the owner, review trust scores, and pick a safe local meetup point." },
                { step: "03", title: "Swap & confirm", text: "Meet up, scan each other's QR codes, and confirm the handoff instantly." },
              ].map((item) => (
                <Card key={item.step} className="rounded-2xl border-border bg-card shadow-card">
                  <CardContent className="p-6">
                    <span className="font-display text-4xl font-bold text-primary/30">{item.step}</span>
                    <h3 className="mt-3 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted/40 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                Built for trust and transparency
              </h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Sparkles, title: "Fair Price Meter", text: "AI-suggested price ranges that explain themselves. You set the final price." },
                { icon: ShieldCheck, title: "Trust Score", text: "Multi-signal reputation: swaps, ratings, response rate, and community vouches." },
                { icon: MapPin, title: "Local-First Exchange", text: "Radius filtering and suggested meetup points keep swaps in your community." },
                { icon: Leaf, title: "Sustainability Dashboard", text: "See the water, CO₂, and items-reused impact of every swap you make." },
              ].map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="rounded-2xl border-border bg-card shadow-card">
                    <CardContent className="p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{feature.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{feature.text}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  Fresh on the rack
                </h2>
                <p className="mt-2 text-muted-foreground">Recently listed by people near you.</p>
              </div>
              <Button variant="ghost" className="hidden gap-1 sm:inline-flex" asChild>
                <Link to="/browse">
                  Browse all <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
            <div className="mt-8 flex justify-center sm:hidden">
              <Button variant="outline" asChild>
                <Link to="/browse">Browse all</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-primary px-4 py-16 text-primary-foreground sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 text-center sm:grid-cols-3">
              <div><p className="font-display text-4xl font-bold">12,400+</p><p className="mt-1 text-primary-foreground/80">Items swapped</p></div>
              <div><p className="font-display text-4xl font-bold">2.4M L</p><p className="mt-1 text-primary-foreground/80">Water saved</p></div>
              <div><p className="font-display text-4xl font-bold">31t</p><p className="mt-1 text-primary-foreground/80">CO₂ avoided</p></div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
