import { Link, useLocation } from "react-router-dom";
import { Menu, Shirt } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { PointsBalance } from "@/components/common/points-balance";
import { NotificationBell } from "@/components/common/notification-bell";
import { currentUser } from "@/mocks/users";
import { cn } from "@/lib/utils";
const publicLinks = [
  { label: "Browse", to: "/browse" },
  { label: "How it works", to: "/#how-it-works" },
  { label: "About", to: "/about" }
];
const appLinks = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Browse", to: "/browse" },
  { label: "Add Item", to: "/add-item" },
  { label: "Swaps", to: "/swaps" },
  { label: "Sustainability", to: "/sustainability" }
];
function SiteHeader({ variant = "public" }) {
  const [open, setOpen] = useState(false);
  const pathname = useLocation().pathname;
  const isApp = variant === "app" || variant === "admin";
  const links = isApp ? appLinks : publicLinks;
  return <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Shirt className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight">CircleRack</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => <Link
    key={link.to}
    to={link.to}
    className={cn(
      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
      pathname === link.to || link.to !== "/" && pathname.startsWith(link.to) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
    )}
  >
              {link.label}
            </Link>)}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isApp ? <>
              <PointsBalance balance={currentUser.pointsBalance} />
              <NotificationBell count={currentUser.unreadNotifications} />
              <Button variant="ghost" size="icon" className="rounded-full" asChild>
                <Link to={`/trust/${currentUser.id}`}>
                  <img
    src={currentUser.avatar}
    alt={currentUser.name}
    className="h-8 w-8 rounded-full object-cover"
  />
                </Link>
              </Button>
            </> : <>
              <Button variant="ghost" asChild>
                <Link to="/auth">Log in</Link>
              </Button>
              <Button asChild>
                <Link to="/auth">Get started</Link>
              </Button>
            </>}
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-background">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between pb-6 pt-2">
                <span className="font-display text-lg font-semibold">Menu</span>
              </div>
              <nav className="flex flex-col gap-1">
                {links.map((link) => <Link
    key={link.to}
    to={link.to}
    onClick={() => setOpen(false)}
    className={cn(
      "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
      pathname === link.to || link.to !== "/" && pathname.startsWith(link.to) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
    )}
  >
                    {link.label}
                  </Link>)}
              </nav>
              <div className="mt-auto flex flex-col gap-2 border-t border-border pt-6">
                {isApp ? <div className="flex items-center justify-between">
                    <PointsBalance balance={currentUser.pointsBalance} />
                    <NotificationBell count={currentUser.unreadNotifications} />
                  </div> : <>
                    <Button variant="outline" asChild>
                      <Link to="/auth" onClick={() => setOpen(false)}>
                        Log in
                      </Link>
                    </Button>
                    <Button asChild>
                      <Link to="/auth" onClick={() => setOpen(false)}>
                        Get started
                      </Link>
                    </Button>
                  </>}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>;
}
export {
  SiteHeader
};
