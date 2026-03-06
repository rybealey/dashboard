import { ShieldCheck, Lock, Check } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import LogoIcon from "@/app/components/LogoIcon";
import MeshPattern from "@/app/components/MeshPattern";

const steps = [
  { title: "Business Details", subtitle: "Basic information" },
  { title: "Contact & Address", subtitle: "Location details" },
  { title: "Review & Submit", subtitle: "Confirm application" },
];

export default function ApplicationBrandPanel({
  currentStep,
  variant = "steps",
}: {
  currentStep?: number;
  variant?: "steps" | "trust";
}) {
  return (
    <div className="sticky top-0 hidden h-screen w-[640px] shrink-0 bg-gradient-to-b from-brand via-brand-mid to-brand-sage lg:block">
      <MeshPattern />
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-12 px-16 py-20">
        {/* Brand Center */}
        <div className="flex flex-col items-center gap-8">
          <LogoIcon />
          <h1
            className="font-display text-5xl font-bold text-white"
            style={{ letterSpacing: "-0.5px" }}
          >
            impeccabyte
          </h1>
          <p className="text-base tracking-wide text-white/80">
            Business application
          </p>
        </div>

        {/* Divider */}
        <Separator className="w-[60px] bg-white/[.27]" />

        {variant === "steps" && currentStep !== undefined ? (
          <div className="flex w-[280px] flex-col">
            {steps.map((step, i) => {
              const stepNum = i + 1;
              const isActive = stepNum === currentStep;
              const isCompleted = stepNum < currentStep;
              const isLast = i === steps.length - 1;

              return (
                <div key={stepNum} className="flex w-full gap-4">
                  {/* Left column: dot + line */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isActive || isCompleted
                          ? "bg-white text-brand"
                          : "bg-white/20 text-white/60"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        stepNum
                      )}
                    </div>
                    {!isLast && (
                      <div
                        className={`h-8 w-0.5 ${
                          isActive || isCompleted
                            ? "bg-white/[.33]"
                            : "bg-white/20"
                        }`}
                      />
                    )}
                  </div>

                  {/* Right column: text */}
                  <div className="flex flex-col gap-0.5 pt-1">
                    <span
                      className={`text-sm ${
                        isActive
                          ? "font-semibold text-white"
                          : isCompleted
                            ? "font-semibold text-white"
                            : "font-medium text-white/[.47]"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`text-xs ${
                        isActive
                          ? "text-white/60"
                          : isCompleted
                            ? "text-white/60"
                            : "text-white/[.33]"
                      }`}
                    >
                      {step.subtitle}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-white/60" />
              <span className="text-xs font-medium text-white/60">
                Bank-level security
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-white/60" />
              <span className="text-xs font-medium text-white/60">
                256-bit encryption
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
