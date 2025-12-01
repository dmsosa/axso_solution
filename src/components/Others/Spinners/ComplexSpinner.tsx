// Spinner.tsx
import React from "react";

export interface IComplexSpinnerProps {
  size?: number;                // px, default 32
  strokeWidth?: number;         // ring width, default 4
  color?: string;               // CSS color for rotating part, default: currentColor
  trackColor?: string;          // background ring color, default: rgba(0,0,0,0.1)
  label?: string | null;        // accessible label (sr-only). If null, aria-hidden true
  className?: string;
  speed?: number;               // rotation duration in seconds
}

export default function ComplexSpinner({
  size = 32,
  strokeWidth = 4,
  color = "currentColor",
  trackColor = "rgba(0,0,0,0.08)",
  label = "Lädt…",
  className = "",
  speed = 0.9,
}: IComplexSpinnerProps)  {
  const half = size / 2;
  const radius = half - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const dashArray = circumference * 0.75; // visible arc
  const dashOffset = circumference * 0.25;

  const style: React.CSSProperties = {
    width: size,
    height: size,
    animation: `spinner-rotate ${speed}s linear infinite`,
  };

  return (
    <span
      role={label ? "status" : undefined}
      aria-live={label ? "polite" : undefined}
      className={`inline-flex items-center ${className}`}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        style={style}
        aria-hidden={label ? "false" : "true"}
        focusable="false"
      >
        {/* background track */}
        <circle
          cx={half}
          cy={half}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        {/* rotating arc */}
        <circle
          cx={half}
          cy={half}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${dashArray} ${circumference}`}
          strokeDashoffset={dashOffset}
        />
      </svg>

      {label ? <span className="sr-only">{label}</span> : null}

      {/* local keyframes (scoped via style tag) */}
      <style>{`
        @keyframes spinner-rotate {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </span>
  );
};