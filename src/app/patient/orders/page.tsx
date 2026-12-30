import { Package } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";

export default function PatientOrdersPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark sm:text-4xl">
        Pharmacy orders
      </h1>

      <p className="mt-3 text-sm text-muted">
        Review your healthcare product orders.
      </p>

      <div className="mt-8">
        <EmptyState
          icon={Package}
          title="No orders yet"
          description="The pharmacy is a demonstration storefront. You can explore products and manage your shopping cart."
          actionLabel="Explore Pharmacy"
          actionHref="/pharmacy"
        />
      </div>
    </div>
  );
}