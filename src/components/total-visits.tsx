"use client";

import { useEffect, useState } from "react";

export default function TotalVisits() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function refreshCount() {
      try {
        const response = await fetch("/api/visits", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const data = await response.json();

        if (active && typeof data.total === "number") {
          setVisits(data.total);
        }
      } catch {
        // Keep the counter unobtrusive if Analytics is unavailable.
      }
    }

    void refreshCount();

    const interval = window.setInterval(() => {
      void refreshCount();
    }, 300000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="total-visits">
      <span className="total-visits-label">OUR DIGITAL COMMUNITY</span>
      <p className="total-visits-number">
        {visits === null || visits === 0 ? "—" : visits.toLocaleString("en")}
      </p>
      <span className="total-visits-caption">Total website visits</span>
    </div>
  );
}
