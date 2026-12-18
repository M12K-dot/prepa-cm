"use client";

import { useEffect, useState } from "react";

type Mode = "light" | "dark";

// Bascule clair/sombre. L'état réel vit sur <html>.classList ; on le lit au montage pour rester
// cohérent avec le script anti-flash du layout, puis on le mémorise dans localStorage.
export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("light");

  useEffect(() => {
    setMode(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Mode = document.documentElement.classList.toggle("dark") ? "dark" : "light";
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Stockage indisponible (mode privé) : la bascule reste valable pour la session.
    }
    setMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mode === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
      aria-pressed={mode === "dark"}
      className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-ink transition hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {mode === "dark" ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
