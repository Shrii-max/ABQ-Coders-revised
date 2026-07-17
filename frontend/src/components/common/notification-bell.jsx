import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
function NotificationBell({ count = 0 }) {
  return <Button
    variant="ghost"
    size="icon"
    className="relative rounded-full"
    onClick={() => toast("Notifications panel coming soon")}
    aria-label="Notifications"
  >
      <Bell className="h-5 w-5 text-foreground" />
      {count > 0 && <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
          {count > 9 ? "9+" : count}
        </span>}
    </Button>;
}
export {
  NotificationBell
};
