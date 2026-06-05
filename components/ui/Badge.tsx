import { cn } from "@/lib/utils";

type BadgeVariant = "teal" | "coral" | "blue-grey" | "white";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  teal: "bg-teal/10 text-teal border border-teal/20",
  coral: "bg-coral/10 text-coral border border-coral/20",
  "blue-grey": "bg-blue-grey/10 text-blue-grey border border-blue-grey/20",
  white: "bg-white/10 text-white border border-white/20",
};

export default function Badge({ children, variant = "teal", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
