import Image from "next/image";
import Link from "next/link";

import { doctor } from "@/data/doctor";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-3"
      aria-label={`${doctor.name} homepage`}
    >
      <Image
        src="/logo.svg"
        alt=""
        width={44}
        height={44}
        className="h-10 w-10 sm:h-11 sm:w-11"
      />

      <div>
        <span className="block font-heading text-[17px] leading-tight font-bold text-ink sm:text-xl">
          {doctor.name}
        </span>

        <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-muted">
          {doctor.specialty}
        </span>
      </div>
    </Link>
  );
}