export default function GridBackground({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 dot-grid pointer-events-none ${className}`}
      aria-hidden
    />
  );
}
