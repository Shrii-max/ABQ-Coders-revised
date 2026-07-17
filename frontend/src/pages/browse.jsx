import { useState } from "react";
import { Filter, Map as MapIcon, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ItemCard } from "@/components/items/item-card";
import { EmptyState } from "@/components/common/empty-state";
import { items } from "@/mocks/items";

const categories = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"];
const sizes = ["All", "XS", "S", "M", "L", "XL", "8", "9", "10", "30", "31", "32"];
const conditions = ["All", "New", "Like New", "Good", "Fair", "Well-loved"];

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [size, setSize] = useState("All");
  const [condition, setCondition] = useState("All");
  const [radius, setRadius] = useState([5]);
  const [pointsRange, setPointsRange] = useState([0, 1000]);
  const [view, setView] = useState("grid");

  const filtered = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.brand.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || item.category === category;
    const matchesSize = size === "All" || item.size === size;
    const matchesCondition = condition === "All" || item.condition.replace("-", " ").toLowerCase() === condition.toLowerCase();
    const matchesPoints = item.listedPoints >= pointsRange[0] && item.listedPoints <= pointsRange[1];
    return matchesSearch && matchesCategory && matchesSize && matchesCondition && matchesPoints;
  });

  const activeFiltersCount = [category !== "All", size !== "All", condition !== "All"].filter(Boolean).length;

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="rounded-xl border-border bg-background"><SelectValue /></SelectTrigger>
          <SelectContent>{categories.map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Size</Label>
        <Select value={size} onValueChange={setSize}>
          <SelectTrigger className="rounded-xl border-border bg-background"><SelectValue /></SelectTrigger>
          <SelectContent>{sizes.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Condition</Label>
        <Select value={condition} onValueChange={setCondition}>
          <SelectTrigger className="rounded-xl border-border bg-background"><SelectValue /></SelectTrigger>
          <SelectContent>{conditions.map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent>
        </Select>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between"><Label>Radius</Label><span className="text-sm text-muted-foreground">{radius[0]} km</span></div>
        <Slider value={radius} onValueChange={setRadius} max={20} step={1} />
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between"><Label>Points range</Label><span className="text-sm text-muted-foreground">{pointsRange[0]} - {pointsRange[1]}</span></div>
        <Slider value={pointsRange} onValueChange={setPointsRange} max={1000} step={50} />
      </div>
      <Button variant="outline" className="w-full rounded-xl" onClick={() => { setCategory("All"); setSize("All"); setCondition("All"); setRadius([5]); setPointsRange([0, 1000]); }}>
        <X className="mr-2 h-4 w-4" /> Reset filters
      </Button>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader variant="app" />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-semibold text-foreground">Browse items</h1>
              <p className="text-sm text-muted-foreground">Find pre-loved clothes in your community</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant={view === "grid" ? "default" : "outline"} size="sm" className="rounded-xl" onClick={() => setView("grid")}><Filter className="mr-1.5 h-4 w-4" /> Grid</Button>
              <Button variant={view === "map" ? "default" : "outline"} size="sm" className="rounded-xl" onClick={() => setView("map")}><MapIcon className="mr-1.5 h-4 w-4" /> Map</Button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row">
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-card">
                <h2 className="font-display font-semibold text-foreground">Filters</h2>
                <div className="mt-4"><FilterContent /></div>
              </div>
            </aside>

            <div className="flex items-center gap-2 lg:hidden">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search items, brands..." className="rounded-xl border-border bg-background pl-9" />
              </div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="relative rounded-xl">
                    <SlidersHorizontal className="h-4 w-4" />
                    {activeFiltersCount > 0 && (<span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">{activeFiltersCount}</span>)}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 bg-background">
                  <h2 className="font-display text-lg font-semibold text-foreground">Filters</h2>
                  <div className="mt-4"><FilterContent /></div>
                </SheetContent>
              </Sheet>
            </div>

            <div className="flex-1">
              <div className="hidden items-center gap-2 lg:flex">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search items, brands..." className="rounded-xl border-border bg-background pl-9" />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                <span>{filtered.length} results</span>
                <Select defaultValue="newest">
                  <SelectTrigger className="h-8 w-auto rounded-lg border-border bg-background text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest first</SelectItem>
                    <SelectItem value="price-low">Points: low to high</SelectItem>
                    <SelectItem value="price-high">Points: high to low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {view === "grid" ? (
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((item) => (<ItemCard key={item.id} item={item} />))}
                </div>
              ) : (
                <div className="mt-6 flex h-96 items-center justify-center rounded-2xl border border-dashed border-border bg-muted">
                  <p className="text-muted-foreground">Map view is a placeholder in this frontend prototype.</p>
                </div>
              )}

              {filtered.length === 0 && (
                <div className="mt-8"><EmptyState title="No items found" description="Try adjusting your filters or search terms." /></div>
              )}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
