"use client";

import { useEffect, useState } from "react";

const EVENTS = [
  "Client viewed proposal",
  "Invoice marked overdue",
  "Assets uploaded",
  "Lead revisited pricing page",
  "Project milestone completed",
];

export function useLiveActivity() {
  const [activity, setActivity] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const next =
        EVENTS[Math.floor(Math.random() * EVENTS.length)];

      setActivity((prev) => [next, ...prev.slice(0, 4)]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return activity;
}