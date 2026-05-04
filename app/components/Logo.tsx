import React from "react";

export default function Logo({ className = "", width = 40, height = 40 }: { className?: string; width?: number; height?: number }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-foreground"
      >
        {/* Background rounded square for a solid look */}
        <rect width="100" height="100" rx="20" fill="currentColor" fillOpacity="0.05" />
        {/* Abstract sharp 'M' combined with fin motif */}
        <path
          d="M25 75L40 25L55 60L75 25V75"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="miter"
        />
        <circle cx="75" cy="25" r="4" fill="currentColor" />
      </svg>
      <span
        className="text-foreground tracking-tight font-serif text-2xl font-bold"
        style={{ fontFamily: "var(--font-fraunces)" }}
      >
        Mako
      </span>
    </div>
  );
}
