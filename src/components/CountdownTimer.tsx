import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [targetDate, setTargetDate] = useState<number>(new Date("2026-05-16T00:00:00").getTime());
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("colosseum_admin_data");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.deadline) setTargetDate(new Date(data.deadline).getTime());
      } catch (e) {
        console.error("Failed to parse admin data", e);
      }
    }
  }, []);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft(null);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="flex flex-wrap justify-center gap-4 md:gap-8 mt-12"
    >
      <TimeUnit label="Days" value={timeLeft.days} />
      <TimeUnit label="Hours" value={timeLeft.hours} />
      <TimeUnit label="Mins" value={timeLeft.minutes} />
      <TimeUnit label="Secs" value={timeLeft.seconds} />
    </motion.div>
  );
}

function TimeUnit({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
        
        <div className="relative w-16 h-16 md:w-24 md:h-24 bg-stone-rome/40 backdrop-blur-md border border-gold/20 flex items-center justify-center rounded-sm">
          <span className="font-display text-2xl md:text-4xl text-gold-gradient font-bold tracking-tighter">
            {value.toString().padStart(2, "0")}
          </span>
          
          {/* Roman style accent corners */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/40" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold/40" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold/40" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/40" />
        </div>
      </div>
      <span className="mt-2 font-heading text-[0.6rem] md:text-[0.7rem] uppercase tracking-[0.3em] text-gold/60">
        {label}
      </span>
    </div>
  );
}
