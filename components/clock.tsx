"use client";

import { useEffect, useState } from "react";

/** Live local time in Pakistan (PKT). Renders a placeholder until mounted. */
export function Clock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Karachi",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  const [h, m] = (time ?? "--:--").split(":");
  return (
    <span className={`tabular-nums ${className}`}>
      {h}
      <span className="animate-blink">:</span>
      {m} PKT
    </span>
  );
}
