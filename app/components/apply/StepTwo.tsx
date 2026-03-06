"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  Plus,
  Upload,
  FileText,
  User,
  Check,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProgressBar from "./ProgressBar";
import { saveStepTwo, uploadDocument } from "@/app/apply/actions";
import type {
  ApplicationRow,
  ApplicationMember,
  ApplicationDocument,
} from "@/lib/types/application";

const stateOptions = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN",
  "IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV",
  "NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN",
  "TX","UT","VT","VA","WA","WV","WI","WY",
];

const emptyMember: ApplicationMember = {
  full_name: "",
  ownership_pct: "",
  address: "",
  suite: "",
  city: "",
  state: "",
  zip: "",
};

const documentSlots = [
  { key: "articles", label: "Articles of Organization / Incorporation" },
  { key: "ein", label: "IRS SS-4 (EIN Letter)" },
  { key: "identity", label: "Identity Document" },
];

function MemberCard({
  index,
  member,
  onChange,
  onRemove,
  errors,
}: {
  index: number;
  member: ApplicationMember;
  onChange: (m: ApplicationMember) => void;
  onRemove: (() => void) | null;
  errors: Record<string, string>;
}) {
  const update = (field: keyof ApplicationMember, value: string) =>
    onChange({ ...member, [field]: value });

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-field-border bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-brand" />
          <span className="text-sm font-semibold text-text-primary">
            Member {index}
          </span>
        </div>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-text-muted hover:text-red-500"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-2">
          <Label className="text-sm font-medium text-text-primary">
            Full Name
          </Label>
          <Input
            value={member.full_name}
            onChange={(e) => update("full_name", e.target.value)}
            placeholder="Jane Doe"
            className={`h-10 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors[`member_${index}_name`] ? "border-red-500" : ""}`}
          />
          {errors[`member_${index}_name`] && (
            <span className="text-xs text-red-600">{errors[`member_${index}_name`]}</span>
          )}
        </div>
        <div className="flex w-[100px] shrink-0 flex-col gap-2">
          <Label className="text-sm font-medium text-text-primary">
            Ownership %
          </Label>
          <Input
            value={member.ownership_pct}
            onChange={(e) => update("ownership_pct", e.target.value)}
            placeholder="25"
            className={`h-10 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors[`member_${index}_pct`] ? "border-red-500" : ""}`}
          />
          {errors[`member_${index}_pct`] && (
            <span className="text-xs text-red-600">{errors[`member_${index}_pct`]}</span>
          )}
        </div>
      </div>

      {/* Mailing Address */}
      <div className="flex flex-col gap-3">
        <Label className="text-xs font-medium uppercase tracking-wide text-text-muted">
          Mailing Address
        </Label>
        <div className="flex flex-col gap-3">
          <Input
            value={member.address}
            onChange={(e) => update("address", e.target.value)}
            placeholder="123 Main St"
            className={`h-10 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors[`member_${index}_address`] ? "border-red-500" : ""}`}
          />
          <div className="flex gap-3">
            <Input
              value={member.suite}
              onChange={(e) => update("suite", e.target.value)}
              placeholder="Suite"
              className="h-10 flex-1 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand"
            />
            <Input
              value={member.zip}
              onChange={(e) => update("zip", e.target.value)}
              placeholder="Zip"
              className={`h-10 w-[80px] shrink-0 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors[`member_${index}_zip`] ? "border-red-500" : ""}`}
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                value={member.city}
                onChange={(e) => update("city", e.target.value)}
                placeholder="City"
                className={`h-10 w-full rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors[`member_${index}_city`] ? "border-red-500" : ""}`}
              />
            </div>
            <div className="w-[80px] shrink-0">
              <Select value={member.state} onValueChange={(v) => update("state", v)}>
                <SelectTrigger className={`h-10 rounded-md border-field-border bg-white px-3 text-sm shadow-none focus:ring-1 focus:ring-brand ${errors[`member_${index}_state`] ? "border-red-500" : ""}`}>
                  <SelectValue placeholder="ST" />
                </SelectTrigger>
                <SelectContent>
                  {stateOptions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input
              value={member.zip}
              onChange={(e) => update("zip", e.target.value)}
              placeholder="XXXXX"
              className="h-10 w-[80px] shrink-0 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function DocumentUpload({
  docKey,
  label,
  uploadedDoc,
  onUploaded,
  applicationId,
}: {
  docKey: string;
  label: string;
  uploadedDoc: ApplicationDocument | undefined;
  onUploaded: (doc: ApplicationDocument) => void;
  applicationId: string;
}) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.set("file", file);
    const result = await uploadDocument(formData);
    setUploading(false);

    if ("error" in result) return;

    onUploaded({
      key: docKey,
      label,
      file_name: result.fileName,
      storage_path: result.path,
    });
  }

  return (
    <div className="flex items-center justify-between rounded-lg border border-field-border bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        {uploadedDoc ? (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/10">
            <Check className="h-3.5 w-3.5 text-brand" />
          </div>
        ) : (
          <FileText className="h-4 w-4 text-brand" />
        )}
        <div className="flex flex-col">
          <span className="text-sm font-medium text-text-primary">{label}</span>
          <span className="text-xs text-text-muted">
            {uploadedDoc ? uploadedDoc.file_name : "PDF, PNG, or JPG"}
          </span>
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        className="hidden"
        onChange={handleFile}
      />
      <Button
        variant="outline"
        size="sm"
        disabled={uploading}
        onClick={() => fileRef.current?.click()}
        className="h-8 gap-1.5 rounded-md border-field-border text-xs font-medium text-brand hover:text-brand-dark"
      >
        {uploading ? (
          "Uploading..."
        ) : uploadedDoc ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Replace
          </>
        ) : (
          <>
            <Upload className="h-3.5 w-3.5" />
            Upload
          </>
        )}
      </Button>
    </div>
  );
}

export default function StepTwo({ draft }: { draft: ApplicationRow }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [members, setMembers] = useState<ApplicationMember[]>(
    draft.members && (draft.members as ApplicationMember[]).length > 0
      ? (draft.members as ApplicationMember[])
      : [{ ...emptyMember }]
  );

  const [legalAddress, setLegalAddress] = useState(draft.legal_address ?? "");
  const [legalCity, setLegalCity] = useState(draft.legal_city ?? "");
  const [legalState, setLegalState] = useState(draft.legal_state ?? "");
  const [legalPostal, setLegalPostal] = useState(draft.legal_postal ?? "");

  const [documents, setDocuments] = useState<ApplicationDocument[]>(
    (draft.required_documents as ApplicationDocument[]) ?? []
  );

  function updateMember(index: number, m: ApplicationMember) {
    const next = [...members];
    next[index] = m;
    setMembers(next);
  }

  function removeMember(index: number) {
    setMembers(members.filter((_, i) => i !== index));
  }

  function handleDocUploaded(doc: ApplicationDocument) {
    setDocuments((prev) => {
      const filtered = prev.filter((d) => d.key !== doc.key);
      return [...filtered, doc];
    });
  }

  function collectData() {
    return {
      members,
      legal_address: legalAddress.trim(),
      legal_city: legalCity.trim(),
      legal_state: legalState,
      legal_postal: legalPostal.trim(),
      required_documents: documents,
    };
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};

    members.forEach((m, i) => {
      const idx = i + 1;
      if (!m.full_name.trim()) newErrors[`member_${idx}_name`] = "Required";
      if (!m.ownership_pct.trim()) newErrors[`member_${idx}_pct`] = "Required";
      if (!m.address.trim()) newErrors[`member_${idx}_address`] = "Required";
      if (!m.city.trim()) newErrors[`member_${idx}_city`] = "Required";
      if (!m.state) newErrors[`member_${idx}_state`] = "Required";
      if (!m.zip.trim()) newErrors[`member_${idx}_zip`] = "Required";
    });

    if (!legalAddress.trim()) newErrors.legalAddress = "Street address is required";
    if (!legalCity.trim()) newErrors.legalCity = "City is required";
    if (!legalState) newErrors.legalState = "State is required";
    if (!legalPostal.trim()) newErrors.legalPostal = "Zip code is required";

    const requiredKeys = documentSlots.map((d) => d.key);
    const uploadedKeys = documents.map((d) => d.key);
    const missing = requiredKeys.filter((k) => !uploadedKeys.includes(k));
    if (missing.length > 0) newErrors.documents = `Please upload all required documents`;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleContinue() {
    if (!validate()) return;
    setSaving(true);
    const result = await saveStepTwo(draft.id, collectData());
    setSaving(false);
    if (result.error) {
      setErrors({ form: result.error });
      return;
    }
    router.push("/apply?step=3");
  }

  async function handleBack() {
    setSaving(true);
    await saveStepTwo(draft.id, collectData());
    setSaving(false);
    router.push("/apply?step=1");
  }

  return (
    <div className="flex w-[460px] flex-col gap-7">
      {/* Step Header */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-semibold tracking-[3px] text-brand-light">
          STEP 2 OF 3
        </span>
        <h2 className="text-[28px] font-light text-text-primary">
          Controller Details
        </h2>
        <p className="text-sm leading-[1.6] text-text-muted">
          Provide member details, your business mailing address, and required
          documents.
        </p>
      </div>

      <ProgressBar step={2} total={3} />

      {errors.form && (
        <p className="text-sm text-red-600">{errors.form}</p>
      )}

      {/* Business Members Section */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-text-primary">
            Business Members
          </h3>
          <button
            type="button"
            onClick={() => setMembers([...members, { ...emptyMember }])}
            className="flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-dark"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Member
          </button>
        </div>
        {members.map((member, i) => (
          <MemberCard
            key={i}
            index={i + 1}
            member={member}
            onChange={(m) => updateMember(i, m)}
            onRemove={members.length > 1 ? () => removeMember(i) : null}
            errors={errors}
          />
        ))}
      </div>

      {/* Business Mailing Address */}
      <div className="flex flex-col gap-3">
        <h3 className="text-base font-semibold text-text-primary">
          Business Mailing Address
        </h3>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <Label className="text-sm font-medium text-text-primary">
              Street Address
            </Label>
            <Input
              value={legalAddress}
              onChange={(e) => setLegalAddress(e.target.value)}
              placeholder="100 Business Ave"
              className={`h-10 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors.legalAddress ? "border-red-500" : ""}`}
            />
            {errors.legalAddress && (
              <span className="text-xs text-red-600">{errors.legalAddress}</span>
            )}
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                value={legalCity}
                onChange={(e) => setLegalCity(e.target.value)}
                placeholder="City"
                className={`h-10 w-full rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors.legalCity ? "border-red-500" : ""}`}
              />
            </div>
            <div className="w-[80px] shrink-0">
              <Select value={legalState} onValueChange={setLegalState}>
                <SelectTrigger className={`h-10 rounded-md border-field-border bg-white px-3 text-sm shadow-none focus:ring-1 focus:ring-brand ${errors.legalState ? "border-red-500" : ""}`}>
                  <SelectValue placeholder="ST" />
                </SelectTrigger>
                <SelectContent>
                  {stateOptions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input
              value={legalPostal}
              onChange={(e) => setLegalPostal(e.target.value)}
              placeholder="XXXXX"
              className={`h-10 w-[80px] shrink-0 rounded-md border-field-border bg-white px-3 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-1 focus-visible:ring-brand ${errors.legalPostal ? "border-red-500" : ""}`}
            />
          </div>
        </div>
      </div>

      {/* Required Documents */}
      <div className="flex flex-col gap-3">
        <h3 className="text-base font-semibold text-text-primary">
          Required Documents
        </h3>
        {errors.documents && (
          <p className="text-xs text-red-600">{errors.documents}</p>
        )}
        {documentSlots.map((slot) => (
          <DocumentUpload
            key={slot.key}
            docKey={slot.key}
            label={slot.label}
            uploadedDoc={documents.find((d) => d.key === slot.key)}
            onUploaded={handleDocUploaded}
            applicationId={draft.id}
          />
        ))}
      </div>

      {/* Button Row */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={saving}
          onClick={handleBack}
          className="flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text-primary disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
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
