import React from "react";

type Props = {
  h: string;
  w: string;
};

export default function Spinner({ h, w }: Props) {
  return (
    <div className={`w-${w} h-${h} flex items-center justify-center`}>
      <svg className="h-12 w-h-12 animate-spin" viewBox="0 0 100 100">
        <circle
          fill="none"
          strokeWidth="10"
          className="stroke-current opacity-40"
          cx="50"
          cy="50"
          r="40"
        />
        <circle
          fill="none"
          strokeWidth="10"
          className="stroke-current"
          strokeDasharray="250"
          strokeDashoffset="210"
          cx="50"
          cy="50"
          r="40"
        />
      </svg>
    </div>
  );
}
