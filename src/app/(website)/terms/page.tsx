import type { Metadata } from "next";

import LegalLayout from "@/components/legal/LegalLayout";

import { termsSections } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Understand the conditions and limitations of our demonstration healthcare platform.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Use"
      description="The conditions, responsibilities and limitations associated with using this website."
      sections={termsSections}
    />
  );
}