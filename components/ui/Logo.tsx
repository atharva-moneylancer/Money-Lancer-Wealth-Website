import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Image
      src="/brand/logomark.png"
      alt="Money Lancer Wealth"
      width={128}
      height={128}
      priority
      className={cn("block h-9 w-9 object-contain", inverted && "brightness-0 invert", className)}
    />
  );
}

type Variant = "horizontal" | "vertical";
const VARIANT_SRC: Record<Variant, string> = {
  horizontal: "/brand/horizontal.png",
  vertical: "/brand/vertical.png",
};
const VARIANT_DIMS: Record<Variant, { w: number; h: number }> = {
  horizontal: { w: 1400, h: 320 },
  vertical:   { w: 800,  h: 900 },
};

export function LogoLockup({
  className, inverted = false, variant = "horizontal",
}: { className?: string; inverted?: boolean; variant?: Variant }) {
  if (inverted && variant === "horizontal") {
    // Split render: golden logomark + white text
    return (
      <span className={cn("inline-flex items-center gap-2", className)}>
        <Image
          src="/brand/logomark.png"
          alt=""
          width={128}
          height={128}
          priority
          className="block h-7 w-7 md:h-8 md:w-8 object-contain"
        />
        <span className="text-sm md:text-base font-semibold tracking-tight text-white whitespace-nowrap">
          Money Lancer Wealth
        </span>
      </span>
    );
  }

  const { w, h } = VARIANT_DIMS[variant];
  return (
    <Image
      src={VARIANT_SRC[variant]}
      alt="Money Lancer Wealth"
      width={w}
      height={h}
      priority
      className={cn(
        "block w-auto",
        variant === "horizontal" ? "h-7 md:h-8" : "h-14",
        inverted && "brightness-0 invert",
        className
      )}
    />
  );
}
