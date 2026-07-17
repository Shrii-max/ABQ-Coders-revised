import { useState } from "react";
import { CheckCircle2, QrCode, ScanLine, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Stepper } from "@/components/common/stepper";
import { toast } from "sonner";
const steps = [
  { label: "Show QR", description: "Seller scans" },
  { label: "Scan QR", description: "Buyer confirms" },
  { label: "Waiting", description: "Mutual confirm" },
  { label: "Complete", description: "Rate & done" }
];
function HandoffStepper({ open, onOpenChange }) {
  const [step, setStep] = useState(0);
  const [outcome, setOutcome] = useState(null);
  const reset = () => {
    setStep(0);
    setOutcome(null);
  };
  const next = () => {
    if (step < 2) {
      setStep((s) => s + 1);
    } else {
      setOutcome("success");
      toast.success("Swap handoff confirmed!");
    }
  };
  const fail = () => {
    setOutcome("failed");
    toast.error("Handoff could not be confirmed.");
  };
  return <Dialog open={open} onOpenChange={(v) => {
    if (!v) reset();
    onOpenChange(v);
  }}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Swap Handoff</DialogTitle>
        </DialogHeader>

        <Stepper steps={steps} currentStep={outcome ? 3 : step} className="my-4" />

        {outcome === "success" && <div className="flex flex-col items-center py-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">Swap Successful!</h3>
            <p className="mt-1 text-sm text-muted-foreground">Points have been transferred. How was your experience?</p>
            <div className="mt-6 flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => <button
    key={star}
    onClick={() => toast("Rating submitted (mock)")}
    className="text-2xl text-amber-400 hover:scale-110 transition-transform"
  >
                  ★
                </button>)}
            </div>
            <Button className="mt-6 w-full" onClick={() => onOpenChange(false)}>
              Done
            </Button>
          </div>}

        {outcome === "failed" && <div className="flex flex-col items-center py-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
              <XCircle className="h-10 w-10" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">Swap Failed</h3>
            <p className="mt-1 text-sm text-muted-foreground">The handoff could not be confirmed. You can retry or report an issue.</p>
            <div className="mt-6 flex w-full gap-2">
              <Button variant="outline" className="flex-1" onClick={reset}>
                Retry
              </Button>
              <Button variant="destructive" className="flex-1" onClick={() => toast("Report submitted (mock)")}>
                Report
              </Button>
            </div>
          </div>}

        {outcome === null && step === 0 && <div className="flex flex-col items-center py-4">
            <div className="relative flex aspect-square w-56 items-center justify-center rounded-2xl border-2 border-dashed border-border bg-muted">
              <QrCode className="h-24 w-24 text-muted-foreground" />
              <p className="absolute bottom-4 text-xs text-muted-foreground">Mock QR code</p>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Show this QR code to the other person so they can scan it.
            </p>
            <Button className="mt-6 w-full" onClick={next}>
              Next: Scan their QR
            </Button>
          </div>}

        {outcome === null && step === 1 && <div className="flex flex-col items-center py-4">
            <div className="relative flex aspect-[3/4] w-56 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border bg-muted">
              <ScanLine className="h-16 w-16 text-muted-foreground" />
              <div className="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 bg-primary/50" />
              <p className="absolute bottom-4 text-xs text-muted-foreground">Camera placeholder</p>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Point your camera at the other person's QR code.
            </p>
            <Button className="mt-6 w-full" onClick={next}>
              Simulate scan
            </Button>
          </div>}

        {outcome === null && step === 2 && <div className="flex flex-col items-center py-6 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <h3 className="mt-4 font-display text-lg font-semibold">Waiting for confirmation</h3>
            <p className="mt-1 text-sm text-muted-foreground">Both parties must confirm the handoff.</p>
            <div className="mt-6 flex w-full gap-2">
              <Button variant="outline" className="flex-1" onClick={fail}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={next}>
                Confirm
              </Button>
            </div>
          </div>}
      </DialogContent>
    </Dialog>;
}
export {
  HandoffStepper
};
