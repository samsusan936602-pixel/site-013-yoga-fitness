"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-[var(--sage)] text-[var(--bone)] rounded-full hover:bg-[var(--sage-dark)] hover:shadow-lg",
        secondary: "bg-[var(--clay)] text-[var(--bone)] rounded-full hover:bg-[var(--clay-dark)]",
        outline: "border-1.5 border-[var(--sage)] text-[var(--forest)] rounded-full hover:bg-[var(--sage)] hover:text-[var(--bone)]",
        ghost: "text-[var(--text-secondary)] hover:text-[var(--forest)] hover:bg-[var(--bone-deep)] rounded-full",
        danger: "bg-[var(--danger)] text-white rounded-full hover:opacity-90",
      },
      size: {
        sm: "px-3 py-1.5 text-xs",
        md: "px-5 py-2.5 text-sm",
        lg: "px-7 py-3.5 text-base",
        xl: "px-8 py-4 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = "Button";

export { buttonVariants };
