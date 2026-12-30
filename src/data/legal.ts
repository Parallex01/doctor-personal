export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export const privacySections: LegalSection[] = [
  {
    id: "overview",
    title: "Privacy overview",
    paragraphs: [
      "This website is a demonstration of a digital healthcare platform. It is designed to showcase appointment scheduling, healthcare information, pharmacy browsing and patient-facing interfaces.",
      "The website does not currently provide an operational medical service or maintain a clinical patient database.",
    ],
  },
  {
    id: "information",
    title: "Information entered on the website",
    paragraphs: [
      "Certain interfaces allow visitors to enter fictional information to demonstrate appointment booking, profile management and contact forms.",
      "Visitors should not enter actual medical records, confidential health information, identification documents or sensitive personal information.",
    ],
  },
  {
    id: "browser-storage",
    title: "Browser storage",
    paragraphs: [
      "The demonstration pharmacy may use local browser storage to remember selected products and shopping cart quantities.",
      "Appointment information and certain other demonstration features are maintained temporarily in application memory and may be cleared when the website is refreshed.",
      "Visitors can clear locally stored information through their browser settings.",
    ],
  },
  {
    id: "documents",
    title: "Document previews",
    paragraphs: [
      "The website may provide local document preview functionality for sample medical reports and prescriptions.",
      "These preview features are designed to process selected files within the browser without uploading them to a clinic database.",
      "Only fictional or non-confidential sample documents should be selected.",
    ],
  },
  {
    id: "external-services",
    title: "External services",
    paragraphs: [
      "The website may contain links to external websites or display third-party services when configured.",
      "External services operate under their own privacy policies and terms. Hosting providers may also process technical information according to their own policies.",
    ],
  },
  {
    id: "payments",
    title: "Payments and transactions",
    paragraphs: [
      "The current website does not process actual payments, pharmacy purchases or financial transactions.",
      "Visitors should not provide payment card information, banking details or other financial credentials.",
    ],
  },
  {
    id: "updates",
    title: "Future updates",
    paragraphs: [
      "This demonstration policy must be reviewed and updated before the website is used to provide actual healthcare services.",
      "Production use will require appropriate privacy safeguards, data handling procedures and compliance with applicable requirements.",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    id: "website-purpose",
    title: "Purpose of the website",
    paragraphs: [
      "This website is a frontend demonstration of a healthcare platform and its associated digital services.",
      "The physician profile, clinic information, product listings and appointment functionality may contain illustrative information.",
    ],
  },
  {
    id: "medical-information",
    title: "Medical information",
    paragraphs: [
      "Educational content displayed on this website is provided for demonstration and general informational purposes.",
      "It does not constitute medical advice, diagnosis, treatment or an individual healthcare recommendation.",
      "Medical concerns should be discussed with an appropriately qualified healthcare professional.",
    ],
  },
  {
    id: "appointments",
    title: "Appointment scheduling",
    paragraphs: [
      "Appointments created through this website are simulated bookings.",
      "A demonstration booking reference does not confirm an actual consultation, reservation or doctor-patient relationship.",
    ],
  },
  {
    id: "pharmacy",
    title: "Pharmacy and healthcare products",
    paragraphs: [
      "Product listings, prices and availability are illustrative.",
      "The website does not currently sell, dispense, prescribe or deliver medicines.",
      "Prescription-only products cannot be purchased through the demonstration interface.",
    ],
  },
  {
    id: "credentials",
    title: "Professional credentials",
    paragraphs: [
      "Any sample physician profile or credential display is intended to demonstrate website functionality.",
      "Actual qualifications, medical registrations and professional licences must be independently verified before production use.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paragraphs: [
      "Visitors should use the demonstration responsibly and avoid entering confidential information or attempting to misuse its functionality.",
      "The website should not be relied upon for emergency medical assistance.",
    ],
  },
  {
    id: "availability",
    title: "Website availability",
    paragraphs: [
      "Demonstration features may be modified, removed or temporarily unavailable during development.",
      "Information displayed through the website should not be treated as confirmation of actual healthcare service availability.",
    ],
  },
];