import { redirect } from "next/navigation";
import ApplicationBrandPanel from "@/app/components/apply/ApplicationBrandPanel";
import StepOne from "@/app/components/apply/StepOne";
import StepTwo from "@/app/components/apply/StepTwo";
import StepThree from "@/app/components/apply/StepThree";
import { getOrCreateDraft } from "./actions";

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ step?: string }>;
}) {
  const params = await searchParams;
  const step = Number(params.step) || 1;

  if (step < 1 || step > 3) {
    redirect("/apply?step=1");
  }

  const draft = await getOrCreateDraft();

  // If this draft was already submitted, redirect to submitted page
  if (draft.is_submitted) {
    redirect("/apply/submitted");
  }

  return (
    <div className="flex min-h-screen">
      <ApplicationBrandPanel currentStep={step} variant="steps" />

      {/* Form Panel - scrollable */}
      <div className="flex flex-1 items-start justify-center overflow-y-auto bg-surface px-20 py-12">
        {step === 1 && <StepOne draft={draft} />}
        {step === 2 && <StepTwo draft={draft} />}
        {step === 3 && <StepThree draft={draft} />}
      </div>
    </div>
  );
}
