import { useEffect, useState } from 'react';

// Target launch date: January 1, 2027 (00:00 IST)
const LAUNCH_TARGET_MS = new Date('2027-01-01T00:00:00+05:30').getTime();

function computeTimeLeft(targetMs) {
  const now = Date.now();
  const diff = Math.max(0, targetMs - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isLive: diff === 0 };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeLeft(LAUNCH_TARGET_MS)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(LAUNCH_TARGET_MS));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.isLive) {
    return (
      <p className="text-sm font-medium text-[#0F3F2E]">
        Platform launch window is open — reach out below for current availability.
      </p>
    );
  }

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div
      className="flex flex-col gap-3"
      aria-label="Estimated countdown to launch"
    >
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#5C6B63]">
        <span>Estimated Launch · Jan 1, 2027</span>
      </div>
      <div className="grid grid-cols-4 border border-[#DCD8CE] bg-white rounded-xl overflow-hidden max-w-md w-full divide-x divide-[#DCD8CE]">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="min-w-0 px-1.5 py-2.5 sm:px-4 sm:py-3.5 text-center"
          >
            <div className="tabular-nums text-[17px] min-[375px]:text-lg sm:text-2xl font-semibold tracking-[-0.03em] text-[#14211B] leading-none">
              {unit.value}
            </div>
            <div className="mt-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.03em] sm:tracking-[0.08em] text-[#5C6B63]">
              <span className="sm:hidden">
                {unit.label === 'Hours'
                  ? 'Hrs'
                  : unit.label === 'Minutes'
                  ? 'Min'
                  : unit.label === 'Seconds'
                  ? 'Sec'
                  : unit.label}
              </span>
              <span className="hidden sm:inline">
                {unit.label === 'Minutes' ? 'Min' : unit.label === 'Seconds' ? 'Sec' : unit.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
