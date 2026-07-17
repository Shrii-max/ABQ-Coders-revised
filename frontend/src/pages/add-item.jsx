import { useState } from "react";
import { ArrowLeft, ArrowRight, Camera, Check, FileText, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/common/page-header";
import { Stepper } from "@/components/common/stepper";
import { ConditionRubric } from "@/components/items/condition-rubric";
import { FairPriceMeter } from "@/components/items/fair-price-meter";
import { AiAuditPanel } from "@/components/items/ai-audit-panel";
import { toast } from "sonner";
import fallbackImage from "@/assets/item-denim-jacket-1.jpg";

const steps = [
  { label: "Photos", description: "Upload images" },
  { label: "Details", description: "Describe item" },
  { label: "Condition", description: "Rubric check" },
  { label: "Review", description: "AI audit & price" },
];

const categories = ["Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"];
const types = {
  Tops: ["Shirt", "Sweater", "T-shirt", "Blouse"],
  Bottoms: ["Pants", "Jeans", "Shorts", "Skirt"],
  Dresses: ["Dress", "Jumpsuit"],
  Outerwear: ["Jacket", "Coat", "Hoodie"],
  Shoes: ["Sneakers", "Boots", "Sandals"],
  Accessories: ["Bag", "Hat", "Scarf", "Belt"],
};
const sizes = ["XS", "S", "M", "L", "XL", "One Size", "8", "9", "10", "30", "31", "32"];

const defaultRubric = [
  { id: "no-stains", label: "No visible stains", checked: false },
  { id: "no-holes", label: "No holes or tears", checked: false },
  { id: "no-pilling", label: "Minimal pilling", checked: false },
  { id: "color-true", label: "Color true to photos", checked: false },
  { id: "zippers-buttons", label: "Zippers and buttons functional", checked: false },
  { id: "odor-free", label: "Clean / odor-free", checked: false },
];

export default function AddItemPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    type: "",
    size: "",
    brand: "",
    tags: "",
    condition: "good",
    purchaseYear: "",
    originalPrice: "",
    invoiceProvided: false,
    photos: [],
  });
  const [rubric, setRubric] = useState(defaultRubric);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const handleRubricChange = (id, checked) => setRubric((prev) => prev.map((r) => (r.id === id ? { ...r, checked } : r)));

  const mockItem = {
    id: "preview",
    title: form.title || "Your item preview",
    description: form.description || "Description will appear here.",
    category: form.category || "Tops",
    type: form.type || "Shirt",
    size: form.size || "M",
    brand: form.brand || "Brand",
    tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    condition: form.condition,
    photos: form.photos.length > 0 ? form.photos : [fallbackImage],
    listedPoints: 250,
    sellerId: "u1",
    aiSuggested: {
      min: 180,
      max: 320,
      confidence: 84,
      reasoning: [
        "Comparable items in your community",
        form.originalPrice ? `Original price $${form.originalPrice} considered` : "No original price provided",
        form.purchaseYear ? `${new Date().getFullYear() - Number(form.purchaseYear)} years old` : "Age unknown",
        form.invoiceProvided ? "Invoice provided boosts confidence" : "No invoice provided",
      ],
    },
    availabilityStatus: "available",
    purchaseYear: form.purchaseYear ? Number(form.purchaseYear) : undefined,
    originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
    invoiceProvided: form.invoiceProvided,
    createdAt: new Date().toISOString(),
    location: "Greenwood College",
  };

  const mockAudit = {
    overallScore: 78,
    confidence: 82,
    flags: [
      { severity: "info", label: "Photos uploaded", detail: "3 images detected with clear lighting." },
      { severity: "info", label: "Category match", detail: `Detected as ${form.category || "clothing"}.` },
      { severity: "warning", label: "Original price missing?", detail: form.originalPrice ? "Original price provided." : "Add original price for a tighter estimate." },
    ],
    matchedRubric: {},
  };

  const canNext =
    step === 0 ? form.photos.length > 0 :
    step === 1 ? form.title && form.description && form.category && form.type && form.size :
    step === 2 ? rubric.filter((r) => r.checked).length >= 3 :
    true;

  const handlePublish = () => toast.success("Listing published (mock) — backend not connected");

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="List an item" description="Add your pre-loved clothing to the rack." />
      <Stepper steps={steps} currentStep={step} className="mb-10" />

      {step === 0 && (
        <div className="space-y-6">
          <div className="rounded-2xl border-2 border-dashed border-border bg-card p-10 text-center shadow-card">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Camera className="h-7 w-7 text-muted-foreground" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">Upload photos</h3>
            <p className="mt-1 text-sm text-muted-foreground">Drag and drop or click to add up to 6 images.</p>
            <Button variant="outline" className="mt-5 rounded-xl" onClick={() => update("photos", [fallbackImage, fallbackImage])}>
              <Upload className="mr-2 h-4 w-4" /> Add mock photos
            </Button>
          </div>
          {form.photos.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {form.photos.map((photo, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-xl border border-border">
                  <img src={photo} alt={`Preview ${i + 1}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Vintage Levi's Denim Jacket" className="rounded-xl border-border bg-background" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Describe fit, fabric, flaws, and why you're swapping it..." rows={4} className="rounded-xl border-border bg-background" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => update("category", v)}>
                <SelectTrigger className="rounded-xl border-border bg-background"><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>{categories.map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => update("type", v)}>
                <SelectTrigger className="rounded-xl border-border bg-background"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{(types[form.category] ?? []).map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Size</Label>
              <Select value={form.size} onValueChange={(v) => update("size", v)}>
                <SelectTrigger className="rounded-xl border-border bg-background"><SelectValue placeholder="Select size" /></SelectTrigger>
                <SelectContent>{sizes.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Input id="brand" value={form.brand} onChange={(e) => update("brand", e.target.value)} placeholder="e.g. Levi's" className="rounded-xl border-border bg-background" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <Input id="tags" value={form.tags} onChange={(e) => update("tags", e.target.value)} placeholder="vintage, denim, layering" className="rounded-xl border-border bg-background" />
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="purchaseYear">Purchase year (optional)</Label>
              <Input id="purchaseYear" value={form.purchaseYear} onChange={(e) => update("purchaseYear", e.target.value)} placeholder="2022" className="rounded-xl border-border bg-background" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="originalPrice">Original price (optional)</Label>
              <Input id="originalPrice" value={form.originalPrice} onChange={(e) => update("originalPrice", e.target.value)} placeholder="$" className="rounded-xl border-border bg-background" />
            </div>
            <div className="space-y-2">
              <Label>Upload invoice (optional)</Label>
              <Button variant="outline" className="w-full rounded-xl" onClick={() => update("invoiceProvided", !form.invoiceProvided)}>
                <FileText className="mr-2 h-4 w-4" />
                {form.invoiceProvided ? "Invoice added" : "Add invoice"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-card">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">Condition rubric</h3>
            <p className="text-sm text-muted-foreground">Check every statement that honestly describes this item.</p>
          </div>
          <ConditionRubric items={rubric} readOnly={false} onChange={handleRubricChange} />
          <div className="rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
            <p><Sparkles className="inline h-4 w-4 text-primary" /> The AI audit will compare your answers to your photos in the next step.</p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <AiAuditPanel audit={mockAudit} />
          <FairPriceMeter item={mockItem} />
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-lg font-semibold text-foreground">Final listing preview</h3>
            <div className="mt-3 space-y-1 text-sm text-muted-foreground">
              <p><span className="font-medium text-foreground">Title:</span> {mockItem.title}</p>
              <p><span className="font-medium text-foreground">Category:</span> {mockItem.category} · {mockItem.type} · {mockItem.size}</p>
              <p><span className="font-medium text-foreground">Condition:</span> {mockItem.condition.replace("-", " ")}</p>
              <p><span className="font-medium text-foreground">Listed price:</span> {mockItem.listedPoints} points</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-10 flex items-center justify-between">
        <Button variant="outline" className="rounded-xl" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        {step < steps.length - 1 ? (
          <Button className="rounded-xl" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button className="rounded-xl" onClick={handlePublish}>
            <Check className="mr-2 h-4 w-4" /> Publish listing
          </Button>
        )}
      </div>
    </div>
  );
}
