// SimpleSpinner.tsx
export function SimpleSpinner({ size = 6, colorClass = "text-white", className = "" }: {
  size?: number; // Tailwind size in rem units  e.g. 6 -> h-6 w-6
  colorClass?: string;
  className?: string;
}) {
  const sizeClass = `h-${size} w-${size}`;
  // If you prefer fixed px sizes, replace with inline styles.
  return (
    <svg
      className={`${sizeClass} ${colorClass} animate-spin ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
    </svg>
  );
}
