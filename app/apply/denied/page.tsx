import Link from "next/link";
import { CircleX, Headset, RefreshCw } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import ApplicationBrandPanel from "@/app/components/apply/ApplicationBrandPanel";

export default function ApplicationDeniedPage() {
  return (
    <div className="flex min-h-screen">
      <ApplicationBrandPanel variant="trust" />

      {/* Confirmation Panel */}
      <div className="flex flex-1 items-center justify-center bg-surface px-20 py-16">
        <div className="flex w-[420px] flex-col items-center gap-8">
          {/* Icon Circle */}
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#B54A4A]/[.08]">
            <CircleX className="h-9 w-9 text-[#B54A4A]" />
          </div>

          {/* Header Group */}
          <div className="flex w-full flex-col items-center gap-3">
            <span className="text-[11px] font-semibold tracking-[3px] text-brand-light">
              APPLICATION UPDATE
            </span>
            <h2 className="text-[28px] font-light text-text-primary">
              Application not approved
            </h2>
            <p className="w-full text-center text-sm leading-[1.6] text-text-muted">
              Unfortunately, we were unable to approve your application at this
              time. Please review the details below for more information.
            </p>
          </div>

          {/* Reason Card */}
          <div className="flex w-full flex-col gap-4 rounded-lg border border-field-border bg-white p-5">
            <h3 className="text-sm font-semibold text-text-primary">
              Reason for denial
            </h3>
            <div className="flex items-start gap-2.5">
              <div className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B54A4A]" />
              <p className="text-[13px] leading-[1.5] text-text-primary">
                Business documentation could not be verified
              </p>
            </div>
            <Separator className="bg-divider" />
            <div className="flex items-start gap-2.5">
              <div className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B54A4A]" />
              <p className="text-[13px] leading-[1.5] text-text-primary">
                Identity document was expired or unclear
              </p>
            </div>
          </div>

          {/* Contact Support Button */}
          <button className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-field-border bg-white text-sm font-medium text-brand hover:bg-gray-50">
            <Headset className="h-4 w-4" />
            Contact Support
          </button>

          {/* Divider */}
          <div className="flex w-full items-center gap-4">
            <Separator className="flex-1 bg-divider" />
            <span className="text-xs font-medium text-input-icon">or</span>
            <Separator className="flex-1 bg-divider" />
          </div>

          {/* Reapply Button */}
          <Link
            href="/apply?step=1"
            className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-field-border bg-white text-sm font-medium text-brand hover:bg-gray-50"
          >
            <RefreshCw className="h-4 w-4" />
            Start a New Application
          </Link>

          {/* Help Text */}
          <p className="w-full text-center text-xs leading-[1.5] text-input-icon">
            If you believe this decision was made in error, or if you have
            additional documentation, please contact our support team for
            assistance.
          </p>
        </div>
      </div>
    </div>
  );
}
