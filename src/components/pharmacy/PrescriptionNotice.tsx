import { ShieldAlert } from "lucide-react";

export default function PrescriptionNotice() {
  return (
    <div className="rounded-xl bg-sage-light p-6">
      <div className="flex items-center gap-3">
        <ShieldAlert
          size={24}
          strokeWidth={1.5}
          className="text-primary"
        />

        <h3 className="text-sm font-semibold text-primary-dark">
          Important information
        </h3>
      </div>

      <p className="mt-4 text-xs leading-[1.9] text-primary">
        Prescription medicines require appropriate
        professional authorisation and dispensing
        procedures. This demonstration website
        does not verify prescriptions, recommend
        medication or process medicine orders.
      </p>
    </div>
  );
}