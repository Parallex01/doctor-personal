export type CredentialCategory =
  | "education"
  | "registration"
  | "certification"
  | "training";

export interface Credential {
  id: string;
  title: string;
  institution: string;
  category: CredentialCategory;
  year?: string;
  registrationNumber?: string;
  description: string;
  document?: string;
  verified: boolean;
}