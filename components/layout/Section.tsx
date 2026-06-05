import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  withLine?: boolean;
}

export default function Section({ children, className, id, withLine = true }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 md:py-28 px-4 md:px-8 lg:px-16 xl:px-24",
        withLine && "section-line",
        className
      )}
    >
      {children}
    </section>
  );
}
