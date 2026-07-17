import { Link } from "react-router-dom";
import { Heart, Shirt } from "lucide-react";
const footerLinks = [
  { label: "Browse", to: "/browse" },
  { label: "Trust & Safety", to: "/trust/u1" },
  { label: "Sustainability", to: "/sustainability" },
  { label: "Admin", to: "/admin" }
];
function SiteFooter() {
  return <footer className="border-t border-border bg-card py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link to="/" className="flex items-center gap-2 text-foreground">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Shirt className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-semibold tracking-tight">CircleRack</span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Swap smarter. Waste less. A community-driven clothing exchange built on trust and transparency.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            {footerLinks.map((link) => <Link
    key={link.to}
    to={link.to}
    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
  >
                {link.label}
              </Link>)}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {(/* @__PURE__ */ new Date()).getFullYear()} CircleRack. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 fill-terracotta text-terracotta" /> for circular fashion
          </p>
        </div>
      </div>
    </footer>;
}
export {
  SiteFooter
};
