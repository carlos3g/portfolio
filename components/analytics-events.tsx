"use client";

import { useEffect } from "react";
import { setUserProperties, track } from "@/lib/analytics";

/**
 * One delegated listener: any element with `data-event` sends that event, with
 * its `data-event-*` attributes as parameters. Server Components can be
 * instrumented without becoming client components.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    const root = document.documentElement;
    setUserProperties({
      ui_theme: root.classList.contains("dark") ? "dark" : "light",
      ui_language: root.lang,
      reduced_motion: window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches,
    });

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-event]"
      );
      if (!target) return;
      const params: Record<string, string> = {};
      for (const [key, value] of Object.entries(target.dataset)) {
        if (!key.startsWith("event") || key === "event" || !value) continue;
        const name = key.slice(5).replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
        params[name.replace(/^_/, "")] = value;
      }
      track(target.dataset.event as string, params);
    };

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
