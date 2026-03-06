export interface ApplicationMember {
  full_name: string;
  ownership_pct: string;
  address: string;
  suite: string;
  city: string;
  state: string;
  zip: string;
}

export interface ApplicationDocument {
  key: string;
  label: string;
  file_name: string;
  storage_path: string;
}

export interface ApplicationRow {
  id: string;
  user_id: string;
  legal_name: string | null;
  legal_classification: string | null;
  registered_dba: string | null;
  mission_statement: string | null;
  industry: string | null;
  products_services_sold: string | null;
  members: ApplicationMember[] | null;
  legal_address: string | null;
  legal_city: string | null;
  legal_state: string | null;
  legal_postal: string | null;
  required_documents: ApplicationDocument[] | null;
  is_submitted: boolean;
  is_approved: boolean | null;
  created_at: string;
}

export interface StepOneData {
  legal_name: string;
  legal_classification: string;
  registered_dba: string;
  mission_statement: string;
  industry: string;
  products_services_sold: string;
}

export interface StepTwoData {
  members: ApplicationMember[];
  legal_address: string;
  legal_city: string;
  legal_state: string;
  legal_postal: string;
  required_documents: ApplicationDocument[];
}
