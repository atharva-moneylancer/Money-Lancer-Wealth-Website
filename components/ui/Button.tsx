"use client";
import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-gold";
type Size = "sm" | "md" | "lg";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  href?: string;
};

const variantClasses: Record<Variant, string> = {
  primary:    "bg-gold-grad text-ink shadow-gold hover:shadow-elevate hover:brightness-[1.04]",
  light:      "bg-white text-ink shadow-lift hover:bg-cloud",
  secondary:  "bg-white text-ink border border-ink/15 hover:border-gamboge hover:text-gamboge",
  "outline-gold": "border border-gamboge/60 text-flavescent hover:bg-gamboge/15 hover:border-gamboge",
  ghost:      "bg-transparent hover:bg-black/5",
};
const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm rounded-lg",
  md: "h-11 px-5 text-[15px] rounded-xl",
  lg: "h-14 px-7 text-base rounded-xl",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", className, href, children, ...rest }, ref
) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-200 active:translate-y-px disabled:opacity-50 disabled:pointer-events-none",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <Link href={href} className={cls} {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </Link>
    );
  }
  return <button ref={ref} className={cls} {...rest}>{children}</button>;
});
