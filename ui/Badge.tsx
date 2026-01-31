import type { ReactNode } from "react";
import type { VariantProps } from "tailwind-variants";
import { tv } from "tailwind-variants";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/cn";

const badgeVariants = tv({
  base: "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium text-xs",
  variants: {
    variant: {
      con: "bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400",
      pro: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-400",
    },
  },
});

const icons = {
  con: XCircle,
  pro: CheckCircle2,
} as const;

export type BadgeProps = VariantProps<typeof badgeVariants> & {
  children: ReactNode;
  className?: string;
  variant: "con" | "pro";
};

export function Badge({ children, className, variant }: BadgeProps) {
  const Icon = icons[variant];

  return (
    <span className={cn(badgeVariants({ variant }), className)}>
      <Icon className="size-3.5" />
      {children}
    </span>
  );
}
