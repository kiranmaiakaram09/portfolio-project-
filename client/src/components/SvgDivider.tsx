/**
 * SVG Divider Component
 * Animated organic divider between sections with smooth wave effects
 * Design System: Modern Minimalist - subtle, elegant animations
 */

interface SvgDividerProps {
  position?: "top" | "bottom";
  color?: string;
  className?: string;
}

export default function SvgDivider({
  position = "bottom",
  color = "#0D7377",
  className = "",
}: SvgDividerProps) {
  const isTop = position === "top";

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full h-auto"
        style={{
          transform: isTop ? "scaleY(-1)" : "scaleY(1)",
        }}
      >
        <defs>
          <style>{`
            @keyframes wave {
              0%, 100% {
                d: path('M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z');
              }
              50% {
                d: path('M0,60 Q300,30 600,60 T1200,60 L1200,120 L0,120 Z');
              }
            }
            .wave-path {
              animation: wave 4s ease-in-out infinite;
            }
          `}</style>
        </defs>
        <path
          className="wave-path"
          fill={color}
          opacity="0.15"
          d="M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z"
        />
        <path
          className="wave-path"
          fill={color}
          opacity="0.08"
          style={{
            animationDelay: "0.5s",
          }}
          d="M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}
