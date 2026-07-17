import { Link, useLocation } from "react-router-dom";
import { Flag, LayoutDashboard, Shield, Users } from "lucide-react";
import { cn } from "@/lib/utils";
const navItems = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Flagged Listings", to: "/admin", icon: Flag },
  { label: "Users", to: "/admin/users", icon: Users },
  { label: "Trust & Safety", to: "/admin", icon: Shield }
];
function AdminSidebar() {
  const pathname = useLocation().pathname;
  return <aside className="hidden w-64 shrink-0 flex-col gap-6 border-r border-border bg-card p-6 lg:flex">
      <div className="flex items-center gap-2 text-foreground">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background">
          <Shield className="h-5 w-5" />
        </div>
        <span className="font-display text-xl font-semibold tracking-tight">Admin</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
    const Icon = item.icon;
    const active = pathname === item.to || item.to !== "/" && pathname.startsWith(item.to);
    return <Link
      key={item.label}
      to={item.to}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        active ? "bg-foreground/10 text-foreground" : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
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
  AdminSidebar
};
