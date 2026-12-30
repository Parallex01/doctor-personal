import Link from "next/link";

import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-line bg-white p-8 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-light text-primary">
        <Icon size={36} strokeWidth={1.3} />
      </div>

      <h2 className="mt-6 font-heading text-2xl text-primary-dark">
        {title}
      </h2>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
        {description}
      </p>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-7 rounded-lg bg-primary px-6 py-3.5 text-sm font-medium text-white"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}