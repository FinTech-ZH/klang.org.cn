"use client";

import { useId } from "react";

/** 站点标识 — 跟随主题强调色 */
export default function CityUMark({ className = "h-9 w-9" }: { className?: string }) {
  const gid = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <rect x="32" y="32" width="448" height="448" rx="96" fill={`url(#${gid})`} />
      <path
        fill="var(--klang-on-accent)"
        d="M168 156h72c52 0 84 28 84 74 0 34-16 58-46 70l54 100h-58l-48-90h-22v90h-36V156zm36 42v70h34c24 0 38-12 38-35s-14-35-38-35h-34z"
      />
      <defs>
        <linearGradient id={gid} x1="80" y1="64" x2="432" y2="448" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--klang-accent-400)" />
          <stop offset="1" stopColor="var(--klang-accent-600)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
