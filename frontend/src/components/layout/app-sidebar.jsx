import { Link, useLocation } from "react-router-dom";
import {
  HeartHandshake,
  Leaf,
  LayoutDashboard,
  PlusCircle,
  Shirt,
  UserCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Browse", to: "/browse", icon: Shirt },
  { label: "Add Item", to: "/add-item", icon: PlusCircle },
  { label: "Swaps", to: "/swaps", icon: HeartHandshake },
  { label: "Sustainability", to: "/sustainability", icon: Leaf },
  { label: "Trust Profile", to: "/trust/u1", icon: UserCircle }
];
function AppSidebar() {
  const pathname = useLocation().pathname;
  return <aside className="hidden w-64 shrink-0 flex-col gap-6 border-r border-border bg-card p-6 lg:flex">
      <Link to="/" className="flex items-center gap-2 text-foreground">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Shirt className="h-5 w-5" />
        </div>
        <span className="font-display text-xl font-semibold tracking-tight">CircleRack</span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
    const Icon = item.icon;
    const active = pathname === item.to || item.to !== "/" && pathname.startsWith(item.to);
    return <Link
      key={item.to}
      to={item.to}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
      )}
    >
              <Icon className="h-4.5 w-4.5" />
              {item.label}
            </Link>;
  })}
      </nav>
    </aside>;
}
export {
  AppSidebar
};
