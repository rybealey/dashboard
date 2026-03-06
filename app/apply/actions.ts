"use server";

import { createClient } from "@/lib/supabase/server";
import type { ApplicationRow, StepOneData, StepTwoData } from "@/lib/types/application";

export async function getOrCreateDraft(): Promise<ApplicationRow> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  // Look for an existing non-submitted draft
  const { data: existing } = await supabase
    .from("businesses_applications")
    .select("*")
    .eq("user_id", user.id)
    .eq("is_submitted", false)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (existing) return existing as ApplicationRow;

  // Create a new draft
  const { data: created, error } = await supabase
    .from("businesses_applications")
    .insert({ user_id: user.id })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return created as ApplicationRow;
}

export async function saveStepOne(applicationId: string, data: StepOneData) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("businesses_applications")
    .update({
      legal_name: data.legal_name,
      legal_classification: data.legal_classification,
      registered_dba: data.registered_dba,
      mission_statement: data.mission_statement,
      industry: data.industry,
      products_services_sold: data.products_services_sold,
    })
    .eq("id", applicationId);

  if (error) return { error: error.message };
  return { success: true };
}

export async function saveStepTwo(applicationId: string, data: StepTwoData) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("businesses_applications")
    .update({
      members: data.members,
      legal_address: data.legal_address,
      legal_city: data.legal_city,
      legal_state: data.legal_state,
      legal_postal: data.legal_postal,
      required_documents: data.required_documents,
    })
    .eq("id", applicationId);

  if (error) return { error: error.message };
  return { success: true };
}

export async function submitApplication(applicationId: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("businesses_applications")
    .update({ is_submitted: true })
    .eq("id", applicationId);

  if (error) return { error: error.message };
  return { success: true };
}

export async function uploadDocument(
  formData: FormData
): Promise<{ path: string; fileName: string } | { error: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const file = formData.get("file") as File;
  if (!file) return { error: "No file provided" };

  const ext = file.name.split(".").pop();
  const safeName = `${Date.now()}.${ext}`;
  const path = `${user.id}/${safeName}`;

  const { error } = await supabase.storage
    .from("application-documents")
    .upload(path, file);

  if (error) return { error: error.message };

  return { path, fileName: file.name };
}
