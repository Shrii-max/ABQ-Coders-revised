import { MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrustScoreBadge } from "./trust-score-badge";
function ProfileSummary({ user }) {
  return <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center">
      <Avatar className="h-16 w-16 border-2 border-primary/10">
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback className="bg-primary/10 text-primary text-lg">
          {user.name.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-xl font-semibold text-foreground">{user.name}</h2>
          <TrustScoreBadge trust={user.trust} />
        </div>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {user.location} · {user.community}
        </p>
        {user.bio && <p className="mt-2 max-w-xl text-sm text-foreground">{user.bio}</p>}
      </div>
    </div>;
}
export {
  ProfileSummary
};
