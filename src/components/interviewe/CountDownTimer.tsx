'use client'
import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  initialDuration: number;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ initialDuration }) => {
  const [timeRemaining, setTimeRemaining] = useState(initialDuration);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  };

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      if (timeRemaining > 0) {
        setTimeRemaining((prevTime) => prevTime - 1);
      }
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, [timeRemaining]);

  return (
    <div>
      <p className='px-1'>{formatTime(timeRemaining)}</p>
      {timeRemaining === 0 && <p>Countdown Complete!</p>}
    </div>
  );
};

export default CountdownTimer;