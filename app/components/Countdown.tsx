"use client";

import { useEffect, useState } from "react";
import { content } from "../content";
import { useLanguage } from "./LanguageProvider";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(target: number): TimeLeft {
  const distance = Math.max(0, target - Date.now());
  const seconds = Math.floor(distance / 1000);

  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

function pad(value: number, length = 2) {
  return String(value).padStart(length, "0");
}

export default function Countdown({ target }: { target: string }) {
  const { lang } = useLanguage();
  const copy = content[lang].countdown;
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const targetTime = new Date(target).getTime();

    const update = () => setTimeLeft(getTimeLeft(targetTime));
    update();

    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const units = [
    { label: copy.days, value: timeLeft ? pad(timeLeft.days, 3) : "—" },
    { label: copy.hours, value: timeLeft ? pad(timeLeft.hours) : "—" },
    { label: copy.minutes, value: timeLeft ? pad(timeLeft.minutes) : "—" },
    { label: copy.seconds, value: timeLeft ? pad(timeLeft.seconds) : "—" },
  ];

  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
      {units.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <span className="font-serif text-5xl font-light tabular-nums text-gold-light sm:text-6xl">
            {unit.value}
          </span>
          <span className="mt-3 text-[10px] uppercase tracking-[0.3em] text-cream/60">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
