import { ShieldCheck, UserCheck, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { users } from "@/mocks/users";
import { toast } from "sonner";

export default function AdminUsersPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <PageHeader title="Users" description="Community members and trust overview." />

      <Card className="rounded-2xl border-border bg-card shadow-card">
        <CardContent className="p-5">
          <Input placeholder="Search users by name or community" className="rounded-xl border-border bg-background" />
          <div className="mt-4 space-y-3">
            {users.map((user) => (
              <div key={user.id} className="flex flex-col items-start justify-between gap-4 rounded-xl bg-muted/50 px-4 py-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.community} · {user.trust.swapCount} swaps</p>
                  </div>
                </div>
                <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                  <Badge variant="outline" className="gap-1 bg-primary/10 text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {user.trust.value} Trust
                  </Badge>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="rounded-xl" onClick={() => toast("Verified user (mock)")}>
                      <UserCheck className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive" className="rounded-xl" onClick={() => toast("Suspended user (mock)")}>
                      <UserX className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
