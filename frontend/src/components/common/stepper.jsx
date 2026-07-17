import { cn } from "@/lib/utils";
function Stepper({ steps, currentStep, className }) {
  return <div className={cn("w-full", className)}>
      <div className="flex items-start justify-between">
        {steps.map((step, index) => {
    const isCompleted = index < currentStep;
    const isCurrent = index === currentStep;
    const isUpcoming = index > currentStep;
    return <div key={step.label} className="relative flex flex-1 flex-col items-center">
              {index < steps.length - 1 && <div
      className={cn(
        "absolute left-1/2 top-5 h-0.5 w-full",
        isCompleted ? "bg-primary" : "bg-border"
      )}
    />}
              <div
      className={cn(
        "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
        isCompleted && "border-primary bg-primary text-primary-foreground",
        isCurrent && "border-primary bg-background text-primary",
        isUpcoming && "border-border bg-background text-muted-foreground"
      )}
    >
                {index + 1}
              </div>
              <div className="mt-2 text-center">
                <p
      className={cn(
        "text-sm font-medium",
        isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"
      )}
    >
                  {step.label}
                </p>
                {step.description && <p className="hidden text-xs text-muted-foreground sm:block">{step.description}</p>}
              </div>
            </div>;
  })}
      </div>
    </div>;
}
export {
  Stepper
};
