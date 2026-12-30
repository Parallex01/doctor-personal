import Image from "next/image";
import Link from "next/link";

import {
  Clock3,
  MapPin,
  Video,
} from "lucide-react";

import type { MedicalService } from "@/data/services";

interface ServiceItemProps {
  service: MedicalService;
}

export default function ServiceItem({
  service,
}: ServiceItemProps) {
  return (
    <article className="group flex flex-col gap-6 border-b border-line py-8 sm:flex-row sm:items-center lg:gap-10">
      <Link
        href={`/services/${service.slug}`}
        className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl bg-sage-light sm:w-[280px] lg:w-[340px]"
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 100vw, 340px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex-1">
        <Link href={`/services/${service.slug}`}>
          <h2 className="font-heading text-2xl text-primary-dark transition-colors hover:text-primary sm:text-3xl">
            {service.title}
          </h2>
        </Link>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {service.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-5 text-xs text-muted">
          <span className="flex items-center gap-2">
            <Clock3 size={17} />
            {service.duration}
          </span>

          {service.consultationType !== "online" && (
            <span className="flex items-center gap-2">
              <MapPin size={17} />
              In-clinic
            </span>
          )}

          {service.consultationType !== "clinic" && (
            <span className="flex items-center gap-2">
              <Video size={17} />
              Online
            </span>
          )}
        </div>

        <Link
          href={`/services/${service.slug}`}
          className="mt-6 inline-block border-b border-primary pb-1 text-sm font-semibold text-primary"
        >
          Explore Service
        </Link>
      </div>
    </article>
  );
}