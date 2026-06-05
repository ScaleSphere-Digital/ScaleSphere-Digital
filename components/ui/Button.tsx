"use client";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "coral";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-teal text-navy font-semibold hover:bg-teal/90 hover:shadow-[0_0_30px_rgba(30,207,196,0.4)] focus-visible:ring-teal",
  secondary:
    "border border-teal/40 text-teal hover:bg-teal/10 hover:border-teal focus-visible:ring-teal",
  ghost:
    "text-blue-grey hover:text-white hover:bg-white/5 focus-visible:ring-white/30",
  coral:
    "bg-coral text-white font-semibold hover:bg-coral/90 hover:shadow-[0_0_30px_rgba(232,69,90,0.4)] focus-visible:ring-coral",
};

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-navy disabled:opacity-50 disabled:cursor-not-allowed",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
export default Button;
