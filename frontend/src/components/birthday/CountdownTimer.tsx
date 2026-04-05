import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const getNextBirthday = () => {
  const now = new Date();
  let year = now.getFullYear();
  let bd = new Date(year, 3, 4);
  if (now > bd) bd = new Date(year + 1, 3, 4);
  return bd;
};

const CountdownTimer = () => {
  const [diff, setDiff] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const target = getNextBirthday().getTime();
      const d = target - now;
      if (d <= 0) {
        setDiff({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setDiff({
        days: Math.floor(d / 86400000),
        hours: Math.floor((d % 86400000) / 3600000),
        minutes: Math.floor((d % 3600000) / 60000),
        seconds: Math.floor((d % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const isToday = diff.days === 0 && diff.hours === 0 && diff.minutes === 0 && diff.seconds === 0;

  if (isToday) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-white/90 font-medium text-xl"
      >
        🎉 It's Birthday Day! 🎉
      </motion.div>
    );
  }

  const units = [
    { label: "Days", value: diff.days },
    { label: "Hours", value: diff.hours },
    { label: "Min", value: diff.minutes },
    { label: "Sec", value: diff.seconds },
  ];

  return (
    <div className="flex gap-3 justify-center">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex flex-col items-center glass-card !p-3 min-w-[60px]"
        >
          <span className="text-2xl md:text-3xl font-bold text-white/90">
            {String(u.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-white/30">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
