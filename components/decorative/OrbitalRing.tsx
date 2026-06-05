export default function OrbitalRing({
  size = 400,
  className = "",
  opacity = 0.12,
  rotate = 0,
}: {
  size?: number;
  className?: string;
  opacity?: number;
  rotate?: number;
}) {
  return (
    <svg
      width={size}
      height={size * 0.45}
      viewBox={`0 0 ${size} ${size * 0.45}`}
      className={`pointer-events-none absolute ${className}`}
      aria-hidden
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <ellipse
        cx={size / 2}
        cy={(size * 0.45) / 2}
        rx={size / 2 - 2}
        ry={(size * 0.45) / 2 - 2}
        fill="none"
        stroke="#1ecfc4"
        strokeWidth="1"
        strokeDasharray="6 8"
        opacity={opacity}
      />
    </svg>
  );
}
