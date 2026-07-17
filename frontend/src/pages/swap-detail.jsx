import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, MapPin, QrCode, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChatThread } from "@/components/swap/chat-thread";
import { HandoffStepper } from "@/components/swap/handoff-stepper";
import { getSwapById } from "@/mocks/swaps";
import { items } from "@/mocks/items";
import { currentUser, getUserById } from "@/mocks/users";

export default function SwapDetailPage() {
  const { swapId } = useParams();
  const swap = getSwapById(swapId);
  const [handoffOpen, setHandoffOpen] = useState(false);

  if (!swap) {
    return (
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-display text-2xl font-semibold text-foreground">Swap not found</h1>
        <Button className="mt-4" asChild><Link to="/swaps">Back to swaps</Link></Button>
      </div>
    );
  }

  const item = items.find((i) => i.id === swap.itemId);
  const otherUser = getUserById(swap.requesterId === currentUser.id ? swap.ownerId : swap.requesterId);

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-6xl flex-col gap-6 lg:flex-row">
      <div className="flex flex-1 flex-col gap-4 lg:h-full">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="rounded-full" asChild>
            <Link to="/swaps"><ArrowLeft className="mr-1 h-4 w-4" /> Back</Link>
          </Button>
          <h1 className="font-display text-xl font-semibold text-foreground">Swap chat</h1>
        </div>
        <div className="min-h-0 flex-1">
          <ChatThread swap={swap} currentUserId={currentUser.id} />
        </div>
      </div>

      <div className="w-full shrink-0 space-y-4 lg:w-80">
        <Card className="rounded-2xl border-border bg-card shadow-card">
          <CardContent className="p-5">
            <img src={item?.photos[0]} alt={item?.title} className="h-40 w-full rounded-xl object-cover" />
            <h2 className="mt-4 font-display text-lg font-semibold text-foreground">{item?.title}</h2>
            <p className="text-sm text-muted-foreground">{item?.brand} · {item?.size} · {item?.listedPoints} pts</p>
            <Badge variant="outline" className="mt-3 bg-muted text-muted-foreground">{swap.status.replace("-", " ")}</Badge>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border bg-card shadow-card">
          <CardContent className="p-5">
            <h3 className="font-display font-semibold text-foreground">Swap partner</h3>
            <div className="mt-3 flex items-center gap-3">
              <img src={otherUser?.avatar} alt={otherUser?.name} className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p className="text-sm font-medium text-foreground">{otherUser?.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ShieldCheck className="h-3 w-3 text-primary" />
                  {otherUser?.trust.value} Trust
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border bg-card shadow-card">
          <CardContent className="p-5">
            <h3 className="font-display font-semibold text-foreground">Suggested meetup</h3>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              {swap.meetupSuggestion.name}
              <br />
              {swap.meetupSuggestion.address}
            </p>
            <Button className="mt-4 w-full rounded-xl" onClick={() => setHandoffOpen(true)}>
              <QrCode className="mr-2 h-4 w-4" /> Start handoff
            </Button>
          </CardContent>
        </Card>
      </div>

      <HandoffStepper open={handoffOpen} onOpenChange={setHandoffOpen} />
    </div>
  );
}
