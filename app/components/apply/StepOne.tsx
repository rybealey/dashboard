"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import ProgressBar from "./ProgressBar";
import { saveStepOne } from "@/app/apply/actions";
import type { ApplicationRow } from "@/lib/types/application";

const classificationOptions = [
  "Sole Proprietorship",
  "Partnership",
  "Limited Liability Company (LLC)",
  "Corporation",
  "S Corporation",
  "Nonprofit",
];

const industryOptions = [
  "52390 — Financial Transactions Processing",
  "51121 — Software Publishers",
  "54151 — Computer Systems Design",
  "52211 — Commercial Banking",
  "54199 — All Other Professional Services",
];

export default function StepOne({ draft }: { draft: ApplicationRow }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [legalName, setLegalName] = useState(draft.legal_name ?? "");
  const [classification, setClassification] = useState(draft.legal_classification ?? "");
  const [dba, setDba] = useState(draft.registered_dba ?? "");
  const [mission, setMission] = useState(draft.mission_statement ?? "");
  const [industry, setIndustry] = useState(draft.industry ?? "");
  const [tags, setTags] = useState<string[]>(
    draft.products_services_sold ? draft.products_services_sold.split(", ") : []
  );
  const [tagInput, setTagInput] = useState("");

  function addTag() {
    const value = tagInput.trim();
    if (value && !tags.includes(value)) {
      setTags([...tags, value]);
      setTagInput("");
    }
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag));
  }

  function handleTagKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  }

  function collectData() {
    return {
      legal_name: legalName.trim(),
      legal_classification: classification,
      registered_dba: dba.trim(),
      mission_statement: mission.trim(),
      industry,
      products_services_sold: tags.join(", "),
    };
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!legalName.trim()) newErrors.legalName = "Legal business name is required";
    if (!classification) newErrors.classification = "Business classification is required";
    if (!mission.trim()) newErrors.mission = "Mission statement is required";
    if (!industry) newErrors.industry = "Industry is required";
    if (tags.length === 0) newErrors.tags = "At least one product or service is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleContinue() {
    if (!validate()) return;
    setSaving(true);
    const result = await saveStepOne(draft.id, collectData());
    setSaving(false);
    if (result.error) {
      setErrors({ form: result.error });
      return;
    }
    router.push("/apply?step=2");
  }

  async function handleSaveExit() {
    setSaving(true);
    await saveStepOne(draft.id, collectData());
    setSaving(false);
    router.push("/");
  }

  return (
    <div className="flex w-[460px] flex-col gap-7">
      {/* Step Header */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-semibold tracking-[3px] text-brand-light">
          STEP 1 OF 3
        </span>
        <h2 className="text-[28px] font-light text-text-primary">
          Business Details
        </h2>
        <p className="text-sm leading-[1.6] text-text-muted">
          Tell us about your business so we can tailor our services to your
          needs.
        </p>
      </div>

      <ProgressBar step={1} total={3} />

      {errors.form && (
        <p className="text-sm text-red-600">{errors.form}</p>
      )}

      {/* Form Fields */}
      <div className="flex flex-col gap-4">
        {/* Legal Business Name + Classification Row */}
        <div className="flex gap-4">
          <div className="flex flex-1 flex-col gap-2">
            <Label className="text-sm font-medium text-text-primary">
              Legal Business Name
            </Label>
            <Input
              value={legalName}
              onChange={(e) => setLegalName(e.target.value)}
              placeholder="e.g. Acure Holdings"
              className={`h-10 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors.legalName ? "border-red-500" : ""}`}
            />
            {errors.legalName && (
              <span className="text-xs text-red-600">{errors.legalName}</span>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <Label className="text-sm font-medium text-text-primary">
              Business Classification
            </Label>
            <Select value={classification} onValueChange={setClassification}>
              <SelectTrigger className={`h-10 w-full rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none focus:ring-1 focus:ring-brand ${errors.classification ? "border-red-500" : ""}`}>
                <SelectValue placeholder="Select classification" />
              </SelectTrigger>
              <SelectContent>
                {classificationOptions.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.classification && (
              <span className="text-xs text-red-600">{errors.classification}</span>
            )}
          </div>
        </div>

        {/* DBA */}
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-2">
            <Label className="text-sm font-medium text-text-primary">
              Assumed Business Name (DBA)
            </Label>
            <span className="text-xs text-text-muted">optional</span>
          </div>
          <Input
            value={dba}
            onChange={(e) => setDba(e.target.value)}
            placeholder="e.g. Acme Corp"
            className="h-10 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand"
          />
        </div>

        {/* Mission Statement */}
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <Label className="text-sm font-medium text-text-primary">
              Mission Statement
            </Label>
            <span className="text-xs text-text-muted">{mission.length} / 500</span>
          </div>
          <Textarea
            value={mission}
            onChange={(e) => setMission(e.target.value)}
            placeholder="Describe your business mission in a few sentences..."
            rows={3}
            maxLength={500}
            className={`rounded-md border-field-border bg-white px-3 py-2.5 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors.mission ? "border-red-500" : ""}`}
          />
          {errors.mission && (
            <span className="text-xs text-red-600">{errors.mission}</span>
          )}
        </div>

        {/* Industry NAICS Codes */}
        <div className="flex flex-col gap-2">
          <Label className="text-sm font-medium text-text-primary">
            Industry (NAICS Codes)
          </Label>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger className={`h-10 w-full rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none focus:ring-1 focus:ring-brand ${errors.industry ? "border-red-500" : ""}`}>
              <SelectValue placeholder="Search or select industry code" />
            </SelectTrigger>
            <SelectContent>
              {industryOptions.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.industry && (
            <span className="text-xs text-red-600">{errors.industry}</span>
          )}
        </div>

        {/* Products & Services */}
        <div className="flex flex-col gap-2">
          <Label className="text-sm font-medium text-text-primary">
            Products & Services
          </Label>
          <div className={`flex flex-wrap items-center gap-2 rounded-md border bg-white px-3 py-2 ${errors.tags ? "border-red-500" : "border-field-border"}`}>
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="gap-1 rounded bg-surface px-2 py-0.5 text-xs font-medium text-text-primary"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-0.5 text-text-muted hover:text-text-primary"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              onBlur={addTag}
              placeholder={tags.length === 0 ? "Add tags..." : ""}
              className="flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-input-icon"
            />
          </div>
          {errors.tags && (
            <span className="text-xs text-red-600">{errors.tags}</span>
          )}
        </div>
      </div>

      {/* Button Row */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={saving}
          onClick={handleSaveExit}
          className="text-sm font-medium text-text-muted hover:text-text-primary disabled:opacity-50"
        >
          Save & Exit
        </button>
        <Button
          onClick={handleContinue}
          disabled={saving}
          className="h-10 gap-2 rounded-md bg-brand px-6 text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-50"
        >
          {saving ? "Saving..." : "Continue"}
          {!saving && <ArrowRight className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
}
