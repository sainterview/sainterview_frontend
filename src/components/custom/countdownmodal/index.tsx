"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Countdownmodal({
  nextRoute,
  start,
}: {
  nextRoute: string;
  start: number;
}) {
  const [counter, setCounter] = useState(start);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prevCounter) => prevCounter - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (counter <= 0 && nextRoute) {
      router.push(nextRoute);
    }
  }, [counter, nextRoute]);

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 center z-[99999999]">
      <div className="bg-white p-6 rounded font-semibold text-2xl center flex-col">
        <span className="text-3xl font-semibold w-full">
          Your interview starts in
        </span>
        <p className="w-full">{counter}</p>
      </div>
    </div>
  );
}
