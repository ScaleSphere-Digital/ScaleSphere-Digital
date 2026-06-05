import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "glass rounded-xl p-6 transition-all duration-300",
        hover &&
          "hover:border-teal/30 hover:shadow-[0_0_40px_rgba(30,207,196,0.12)] hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}
