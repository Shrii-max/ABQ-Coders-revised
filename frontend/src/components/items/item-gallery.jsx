import { useState } from "react";
import { cn } from "@/lib/utils";
function ItemGallery({ photos, title }) {
  const [active, setActive] = useState(0);
  return <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted shadow-card">
        <img
    src={photos[active]}
    alt={`${title} \u2014 photo ${active + 1}`}
    className="h-full w-full object-cover"
  />
      </div>
      {photos.length > 1 && <div className="flex gap-2 overflow-x-auto pb-1">
          {photos.map((photo, index) => <button
    key={photo}
    onClick={() => setActive(index)}
    className={cn(
      "relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
      active === index ? "border-primary" : "border-transparent hover:border-border"
    )}
  >
              <img
    src={photo}
    alt={`${title} thumbnail ${index + 1}`}
    className="h-full w-full object-cover"
  />
            </button>)}
        </div>}
    </div>;
}
export {
  ItemGallery
};
