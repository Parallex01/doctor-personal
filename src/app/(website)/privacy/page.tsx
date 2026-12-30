import type { Metadata } from "next";

import LegalLayout from "@/components/legal/LegalLayout";

import { privacySections } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Understand how information is handled within our demonstration healthcare website.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="Information about browser storage, demonstration features and the handling of sample information."
      sections={privacySections}
    />
  );
}