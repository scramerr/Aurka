"use client";

import { useState, useEffect } from "react";

export function useAurkaState() {
  const [state, setState] = useState({
    activeLeads: 3,
    revenueGrowth: 18,
    activeProjects: 12,
    clientHealth: 92,
    systemStatus: "active",
  });

  // fake “live system drift”
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => ({
        ...prev,
        revenueGrowth: prev.revenueGrowth + (Math.random() > 0.7 ? 1 : 0),
        clientHealth: Math.max(
          85,
          Math.min(98, prev.clientHealth + (Math.random() - 0.5))
        ),
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return state;
}