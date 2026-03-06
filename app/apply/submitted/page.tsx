import Link from "next/link";
import { CircleCheck, LayoutDashboard } from "lucide-react";
import ApplicationBrandPanel from "@/app/components/apply/ApplicationBrandPanel";

export default function ApplicationSubmittedPage() {
  return (
    <div className="flex min-h-screen">
      <ApplicationBrandPanel variant="trust" />

      {/* Confirmation Panel */}
      <div className="flex flex-1 items-center justify-center bg-surface px-20 py-16">
        <div className="flex w-[420px] flex-col items-center gap-8">
          {/* Icon Circle */}
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand/[.08]">
            <CircleCheck className="h-9 w-9 text-brand" />
          </div>

          {/* Header Group */}
          <div className="flex w-full flex-col items-center gap-3">
            <span className="text-[11px] font-semibold tracking-[3px] text-brand-light">
              APPLICATION RECEIVED
            </span>
            <h2 className="text-[28px] font-light text-text-primary">
              You&apos;re all set!
            </h2>
            <p className="w-full text-center text-sm leading-[1.6] text-text-muted">
              Your application has been submitted successfully and is now under
              review. We&apos;ll notify you by email once a decision has been
              made.
            </p>
          </div>

          {/* What's Next Card */}
          <div className="flex w-full flex-col gap-4 rounded-lg border border-field-border bg-white p-5">
            <h3 className="text-sm font-semibold text-text-primary">
              What happens next?
            </h3>
            {[
              "Our team will review your application and documents",
              "You'll receive an email with your approval status",
              "Once approved, you can begin using Impeccabyte services",
            ].map((text, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                  {i + 1}
                </div>
                <p className="text-sm leading-[1.5] text-text-primary">
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* Dashboard Button */}
          <Link
            href="/"
            className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-field-border bg-white text-sm font-medium text-brand hover:bg-gray-50"
          >
            <LayoutDashboard className="h-4 w-4" />
            Go to Dashboard
          </Link>

          {/* Help Text */}
          <p className="w-full text-center text-xs leading-[1.5] text-input-icon">
            Review typically takes 1–3 business days. You&apos;ll receive
            updates at your registered email address.
          </p>
        </div>
      </div>
    </div>
  );
}
