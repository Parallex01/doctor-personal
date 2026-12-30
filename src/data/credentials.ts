import type { Credential } from "@/types/doctor";

export const credentials: Credential[] = [
  {
    id: "medical-degree",
    title: "Medical Qualification",
    institution: "Institution details pending",
    category: "education",
    description:
      "Medical degree and educational qualification details.",
    verified: false,
  },
  {
    id: "medical-registration",
    title: "Medical Council Registration",
    institution: "Registration authority pending",
    category: "registration",
    description:
      "Professional medical registration and licence information.",
    verified: false,
  },
  {
    id: "professional-certification",
    title: "Professional Certification",
    institution: "Certification authority pending",
    category: "certification",
    description:
      "Additional professional certifications and medical training.",
    verified: false,
  },
];

export const credentialCategories = [
  {
    id: "all",
    label: "All Credentials",
  },
  {
    id: "education",
    label: "Education",
  },
  {
    id: "registration",
    label: "Registration",
  },
  {
    id: "certification",
    label: "Certifications",
  },
  {
    id: "training",
    label: "Training",
  },
] as const;