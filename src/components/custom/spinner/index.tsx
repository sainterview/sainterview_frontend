import React from "react";

export default function Spinner() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg className="h-12 w-h-12 animate-spin" viewBox="0 0 100 100">
        <circle
          fill="none"
          stroke-width="10"
          className="stroke-current opacity-40"
          cx="50"
          cy="50"
          r="40"
        />
        <circle
          fill="none"
          stroke-width="10"
          className="stroke-current"
          stroke-dasharray="250"
          stroke-dashoffset="210"
          cx="50"
          cy="50"
          r="40"
        />
      </svg>
    </div>
  );
}
