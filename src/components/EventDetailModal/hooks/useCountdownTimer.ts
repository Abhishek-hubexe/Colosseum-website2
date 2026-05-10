import { useState, useEffect } from 'react';
import { calculateTimeUntil } from '../utils/dateUtils';

export const useCountdownTimer = (deadline: string | undefined) => {
  const [timeLeft, setTimeLeft] = useState('');
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    if (!deadline) return;

    // Initial calculation
    const updateCountdown = () => {
      const { timeString, isExpired: expired } = calculateTimeUntil(deadline);
      setTimeLeft(timeString);
      setIsExpired(expired);
    };

    updateCountdown();

    // Update every minute
    const interval = setInterval(updateCountdown, 60000);

    return () => clearInterval(interval);
  }, [deadline]);

  return { timeLeft, isExpired };
};
