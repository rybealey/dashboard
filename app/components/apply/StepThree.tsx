"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import ProgressBar from "./ProgressBar";
import { submitApplication } from "@/app/apply/actions";
import type {
  ApplicationRow,
  ApplicationMember,
  ApplicationDocument,
} from "@/lib/types/application";

function ReviewSection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-dark"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
      </div>
      <div className="rounded-lg border border-field-border bg-white">
        {children}
      </div>
    </div>
  );
}

function ReviewRow({
  label,
  value,
  isLast = false,
}: {
  label: string;
  value: string;
  isLast?: boolean;
}) {
  return (
    <div
      className={`flex items-start gap-6 px-5 py-3 ${!isLast ? "border-b border-divider" : ""}`}
    >
      <span className="w-[140px] shrink-0 text-sm text-text-muted">
        {label}
      </span>
      <span className="text-sm text-text-primary">{value}</span>
    </div>
  );
}

function DocumentRow({
  label,
  filename,
}: {
  label: string;
  filename: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-divider px-5 py-3 last:border-0">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10">
        <Check className="h-4 w-4 text-brand" />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-medium text-text-primary">{label}</span>
        <span className="text-xs text-text-muted">{filename}</span>
      </div>
    </div>
  );
}

export default function StepThree({ draft }: { draft: ApplicationRow }) {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const members = (draft.members as ApplicationMember[]) ?? [];
  const documents = (draft.required_documents as ApplicationDocument[]) ?? [];

  async function handleSubmit() {
    if (!agreed) return;
    setSubmitting(true);
    setError(null);
    const result = await submitApplication(draft.id);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    router.push("/apply/submitted");
  }

  function formatMemberAddress(m: ApplicationMember) {
    const parts = [m.address];
    if (m.suite) parts[0] += `, ${m.suite}`;
    parts.push(`${m.city}, ${m.state} ${m.zip}`);
    return parts.join(", ");
  }

  return (
    <div className="flex w-[460px] flex-col gap-7">
      {/* Step Header */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-semibold tracking-[3px] text-brand-light">
          STEP 3 OF 3
        </span>
        <h2 className="text-[28px] font-light text-text-primary">
          Review & Submit
        </h2>
        <p className="text-sm leading-[1.6] text-text-muted">
          Please review your application details below. You can edit any section
          before submitting.
        </p>
      </div>

      <ProgressBar step={3} total={3} />

      {error && <p className="text-sm text-red-600">{error}</p>}

      {/* Business Details Review */}
      <ReviewSection title="Business Details" onEdit={() => router.push("/apply?step=1")}>
        <ReviewRow label="Legal Business Name" value={draft.legal_name || "—"} />
        <ReviewRow label="Business Classification" value={draft.legal_classification || "—"} />
        <ReviewRow label="DBA" value={draft.registered_dba || "—"} />
        <ReviewRow label="Mission Statement" value={draft.mission_statement || "—"} />
        <ReviewRow label="Industry" value={draft.industry || "—"} />
        <ReviewRow
          label="Products & Services"
          value={draft.products_services_sold || "—"}
          isLast
        />
      </ReviewSection>

      {/* Controller Details Review */}
      <ReviewSection title="Controller Details" onEdit={() => router.push("/apply?step=2")}>
        {members.map((m, i) => (
          <div key={i}>
            <div className="border-b border-divider px-5 py-3">
              <span className="text-sm font-semibold text-text-primary">
                Member {i + 1}
              </span>
            </div>
            <ReviewRow label="Full Name" value={m.full_name || "—"} />
            <ReviewRow label="Ownership" value={m.ownership_pct ? `${m.ownership_pct}%` : "—"} />
            <ReviewRow
              label="Mailing Address"
              value={m.address ? formatMemberAddress(m) : "—"}
            />
          </div>
        ))}
        <div className="border-t border-divider px-5 py-3">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
            Business Mailing Address
          </span>
        </div>
        <ReviewRow
          label="Address"
          value={
            draft.legal_address
              ? `${draft.legal_address}, ${draft.legal_city}, ${draft.legal_state} ${draft.legal_postal}`
              : "—"
          }
          isLast
        />
      </ReviewSection>

      {/* Documents Review */}
      <ReviewSection title="Documents" onEdit={() => router.push("/apply?step=2")}>
        {documents.length > 0 ? (
          documents.map((doc) => (
            <DocumentRow key={doc.key} label={doc.label} filename={doc.file_name} />
          ))
        ) : (
          <div className="px-5 py-3 text-sm text-text-muted">No documents uploaded</div>
        )}
      </ReviewSection>

      {/* Agreement */}
      <div className="flex items-start gap-2.5">
        <Checkbox
          id="agreement"
          checked={agreed}
          onCheckedChange={(checked) => setAgreed(checked === true)}
          className="mt-0.5 border-field-border data-[state=checked]:border-brand data-[state=checked]:bg-brand"
        />
        <label htmlFor="agreement" className="text-sm leading-[1.5] text-text-primary">
          I certify that all information provided is accurate and complete. I
          agree to the Terms of Service and Privacy Policy.
        </label>
      </div>

      {/* Button Row */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/apply?step=2")}
          className="flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <Button
          onClick={handleSubmit}
          disabled={!agreed || submitting}
          className="h-10 gap-2 rounded-md bg-brand px-6 text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </Button>
      </div>
    </div>
  );
}
