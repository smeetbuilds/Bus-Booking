import { Check, Armchair, User, CreditCard, CheckCircle } from "lucide-react";

const steps = [
  { label: "Select Seats", shortLabel: "Seats", icon: Armchair },
  { label: "Passenger Info", shortLabel: "Info", icon: User },
  { label: "Payment", shortLabel: "Pay", icon: CreditCard },
  { label: "Confirmation", shortLabel: "Done", icon: CheckCircle },
];

interface BookingStepperProps {
  currentStep: number;
}

export default function BookingStepper({ currentStep }: BookingStepperProps) {
  return (
    <div className="w-full bg-card border-b sticky top-14 z-30" data-testid="booking-stepper">
      <div className="flex items-center max-w-2xl mx-auto px-4 py-3">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const StepIcon = step.icon;

          return (
            <div key={step.label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    isCompleted
                      ? "bg-green-600 dark:bg-green-500 text-white shadow-sm"
                      : isCurrent
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/30 scale-110"
                      : "bg-muted text-muted-foreground"
                  }`}
                  data-testid={`stepper-step-${index}`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <StepIcon className="h-4 w-4" />
                  )}
                </div>
                <span
                  className={`text-[10px] sm:text-xs text-center leading-tight transition-all ${
                    isCurrent
                      ? "font-bold text-foreground"
                      : isCompleted
                      ? "text-green-600 dark:text-green-500 font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  <span className="hidden sm:block">{step.label}</span>
                  <span className="sm:hidden">{step.shortLabel}</span>
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-1 sm:mx-2 rounded-full transition-all ${
                    isCompleted ? "bg-green-600 dark:bg-green-500" : "bg-muted"
                  }`}
                  data-testid={`stepper-line-${index}`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
