import React from "react";

export default function Spinner({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth="3" className="opacity-20 stroke-current text-white" fill="none"/>
      <path d="M4 12a8 8 0 018-8" strokeWidth="3" className="stroke-current text-white" strokeLinecap="round" fill="none"/>
    </svg>
  );
}