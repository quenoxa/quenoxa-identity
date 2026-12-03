import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#6DFF33] focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#6DFF33] text-[#141619] hover:bg-[#5BE823]",
        secondary:
          "border-transparent bg-[#F7F8F9] text-[#2D3238] hover:bg-[#E5E8EC]",
        outline: "border-[#E5E8EC] bg-white/70 text-[#2D3238]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
