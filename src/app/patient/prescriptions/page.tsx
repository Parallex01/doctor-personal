import { FileText } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";

export default function PrescriptionsPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark sm:text-4xl">
        My prescriptions
      </h1>

      <p className="mt-3 text-sm text-muted">
        Access your prescription history.
      </p>

      <div className="mt-8">
        <EmptyState
          icon={FileText}
          title="No prescriptions available"
          description="This workspace is prepared for prescription records. No actual medical prescriptions have been issued."
          actionLabel="View Appointments"
          actionHref="/patient/appointments"
        />
      </div>
    </div>
  );
}