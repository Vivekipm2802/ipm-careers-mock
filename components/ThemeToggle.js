import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

/**
 * Floating light/dark toggle. Sits in the top-right of the app so students
 * can flip modes whenever they want. Theme persists in localStorage.
 *
 * Initial paint is handled in pages/_document.js (inline script before
 * hydration) — this component takes over after mount.
 */
export default function ThemeToggle({ inline = false }) {
  // inline=true renders in normal flow for headers with their own flex
  // rows (test/mock players) instead of fixed top-right positioning.
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t =
      document.documentElement.getAttribute("data-theme") || "light";
    setTheme(t);
    setMounted(true);
  }, []);

  function flip() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("ipm-theme", next);
    } catch (e) {
      // ignore storage errors
    }
  }

  if (!mounted) return null;

  const isLight = theme === "light";

  return (
    <button
      onClick={flip}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={(inline ? "" : "fixed z-30 right-16 lg:right-[112px] ") + "inline-flex items-center gap-2 rounded-full transition-all hover:-translate-y-0.5"}
      style={{
        // Dec 15 2026: right offset moved to className (64px mobile, 112px desktop)
        // so the notification bell fits next to the avatar on desktop.
        ...(inline ? {} : { top: "12px" }),
        height: "38px",
        padding: "0 14px",
        fontSize: "13px",
        fontWeight: 500,
        background: "var(--c-surface)",
        color: "var(--c-text-secondary)",
        border: "1px solid var(--c-border-soft)",
        boxShadow: "var(--c-shadow-xs)",
      }}
    >
      {isLight ? <Moon size={16} /> : <Sun size={16} />}
      <span className={inline ? "hidden md:inline" : ""}>{isLight ? "Dark" : "Light"}</span>
    </button>
  );
}
