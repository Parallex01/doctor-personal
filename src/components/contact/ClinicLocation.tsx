import {
  MapPin,
  Navigation,
  Phone,
  Mail,
} from "lucide-react";

import { clinic } from "@/data/clinic";

export default function ClinicLocation() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <MapPin
          size={25}
          strokeWidth={1.4}
          className="text-primary"
        />

        <h3 className="font-heading text-xl text-primary-dark">
          Visit the clinic
        </h3>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <p className="text-sm font-semibold text-primary-dark">
            {clinic.name}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            {clinic.address}
          </p>
        </div>

        {clinic.phone && (
          <a
            href={`tel:${clinic.phone}`}
            className="flex items-center gap-3 text-sm text-primary"
          >
            <Phone size={17} />
            {clinic.phone}
          </a>
        )}

        {clinic.email && (
          <a
            href={`mailto:${clinic.email}`}
            className="flex items-center gap-3 break-all text-sm text-primary"
          >
            <Mail size={17} />
            {clinic.email}
          </a>
        )}

        {clinic.mapsUrl && (
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-lg border border-primary px-5 py-3 text-sm font-medium text-primary hover:bg-sage-light"
          >
            <Navigation size={17} />

            Get Directions
          </a>
        )}

        {!clinic.mapsUrl && (
          <p className="text-xs text-muted">
            Location and directions will be available
            once clinic details are supplied.
          </p>
        )}
      </div>
    </div>
  );
}