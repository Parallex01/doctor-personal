export interface MedicalService {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  duration: string;
  consultationType: "clinic" | "online" | "both";
  includes: string[];
}

export const services: MedicalService[] = [
  {
    slug: "general-consultation",
    title: "General Consultation",

    shortDescription:
      "Professional medical guidance for everyday health concerns.",

    description:
      "Discuss your symptoms, medical history and health concerns through a personalised medical consultation.",

    image: "/images/services/general-consultation.webp",

    duration: "20–30 minutes",

    consultationType: "both",

    includes: [
      "Medical history review",
      "Symptom assessment",
      "Clinical examination when appropriate",
      "Treatment and follow-up guidance",
    ],
  },

  {
    slug: "preventive-healthcare",
    title: "Preventive Healthcare",

    shortDescription:
      "Take a proactive approach to your long-term wellbeing.",

    description:
      "Explore preventive healthcare through routine assessments, lifestyle discussions and appropriate screening recommendations.",

    image: "/images/services/preventive-healthcare.webp",

    duration: "30–45 minutes",

    consultationType: "clinic",

    includes: [
      "Routine health assessment",
      "Lifestyle discussion",
      "Health risk assessment",
      "Screening recommendations",
    ],
  },

  {
    slug: "chronic-disease-management",
    title: "Chronic Disease Management",

    shortDescription:
      "Ongoing medical support for long-term health conditions.",

    description:
      "Receive ongoing guidance for managing chronic health conditions through regular consultations and personalised care planning.",

    image: "/images/services/chronic-disease.webp",

    duration: "25–40 minutes",

    consultationType: "both",

    includes: [
      "Medical history assessment",
      "Review of existing treatment",
      "Health monitoring guidance",
      "Follow-up planning",
    ],
  },

  {
    slug: "online-consultation",
    title: "Online Consultation",

    shortDescription:
      "Convenient medical guidance from wherever you are.",

    description:
      "Discuss suitable non-emergency health concerns through a scheduled remote consultation.",

    image: "/images/services/online-consultation.webp",

    duration: "15–25 minutes",

    consultationType: "online",

    includes: [
      "Remote medical consultation",
      "Symptom discussion",
      "Review of available reports",
      "Further care recommendations",
    ],
  },

  {
    slug: "follow-up-care",
    title: "Follow-up Care",

    shortDescription:
      "Continued support throughout your healthcare journey.",

    description:
      "Review your progress, discuss ongoing concerns and evaluate the next steps in your care plan.",

    image: "/images/services/follow-up-care.webp",

    duration: "15–20 minutes",

    consultationType: "both",

    includes: [
      "Progress assessment",
      "Treatment review",
      "Discussion of medical reports",
      "Further follow-up guidance",
    ],
  },
];