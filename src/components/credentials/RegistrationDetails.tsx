import { ShieldCheck } from "lucide-react";

import { doctor } from "@/data/doctor";

export default function RegistrationDetails() {
  return (
    <div className="rounded-2xl bg-primary p-7 text-white sm:p-9">
      <ShieldCheck
        size={38}
        strokeWidth={1.3}
        className="text-sage"
      />

      <h2 className="mt-5 font-heading text-2xl">
        Medical registration
      </h2>

      <p className="mt-4 text-sm leading-relaxed text-white/75">
        Professional registration information will
        be displayed once the original details have
        been supplied and verified.
      </p>

      <div className="mt-7 space-y-5 border-t border-white/20 pt-6">
        <div>
          <p className="text-xs text-white/60">
            Practitioner
          </p>

          <p className="mt-1 text-sm font-medium">
            {doctor.name}
          </p>
        </div>

        <div>
          <p className="text-xs text-white/60">
            Registration number
          </p>

          <p className="mt-1 text-sm font-medium">
            {doctor.registrationNumber || "Not provided"}
          </p>
        </div>

        <div>
          <p className="text-xs text-white/60">
            Verification status
          </p>

          <p className="mt-1 text-sm font-medium">
            Pending verification
          </p>
        </div>
      </div>
    </div>
  );
}