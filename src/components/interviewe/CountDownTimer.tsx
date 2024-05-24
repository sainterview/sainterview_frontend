"use client";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";

interface CountdownTimerProps {
  initialDuration: number;
  indterview_id: string | null; // Corrected typo in property name
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({
  initialDuration,
  indterview_id, // Corrected typo in variable name
}) => {
  const [timeRemaining, setTimeRemaining] = useState(initialDuration);
  const router = useRouter();
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(remainingSeconds).padStart(2, "0");

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  };

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      setTimeRemaining((prevTime) => {
        if (prevTime > 0) {
          return prevTime - 1;
        } else {
          clearInterval(countdownInterval); // Clear interval when time reaches 0
          router.push(`/take-interview/${indterview_id}/verify`); // Redirect after countdown ends
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(countdownInterval); // Cleanup on component unmount
  }, []);

  return (
    <div>
      <p className="px-1">{formatTime(timeRemaining)}</p>
      {timeRemaining === 0 && <p>00</p>}
    </div>
  );
};

export default CountdownTimer;
