import Link from "next/link";

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  href?: string;

  variant?: "primary" | "outline" | "light" | "ghost";

  size?: "sm" | "md" | "lg";
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-dark",

    outline:
      "border border-primary text-primary hover:bg-sage-light",

    light:
      "bg-white text-primary hover:bg-sage-light",

    ghost:
      "text-primary hover:bg-sage-light",
  };

  const sizes = {
    sm: "min-h-10 px-4 text-xs",

    md: "min-h-12 px-6 text-sm",

    lg: "min-h-14 px-8 text-sm",
  };

  const styles = cn(
    "inline-flex items-center justify-center gap-2",
    "rounded-lg font-semibold",
    "transition-colors duration-200",
    "disabled:opacity-50",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={styles}
      {...props}
    >
      {children}
    </button>
  );
}