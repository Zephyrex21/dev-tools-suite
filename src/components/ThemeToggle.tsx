import { Moon, Sun } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "../hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const transitioning = useRef(false);
  const isDark = theme === "dark";
  function switchTheme(event: MouseEvent<HTMLButtonElement>) {
    if (transitioning.current) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.dataset.motion === "reduced";
    if (reduced || !document.startViewTransition) {
      toggle();
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
    root.style.setProperty("--theme-x", x + "px");
    root.style.setProperty("--theme-y", y + "px");
    root.style.setProperty("--theme-radius", radius + "px");
    root.dataset.themeTransition = "active";
    transitioning.current = true;
    const cleanup = () => {
      transitioning.current = false;
      delete root.dataset.themeTransition;
      ["--theme-x", "--theme-y", "--theme-radius"].forEach(key => root.style.removeProperty(key));
    };
    try {
      const transition = document.startViewTransition(() => flushSync(toggle));
      void transition.ready.catch(() => {});
      void transition.finished.then(cleanup, cleanup);
    } catch {
      cleanup();
      toggle();
    }
  }
  return (
    <button type="button" onClick={switchTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="focus-ring theme-switch" data-theme={theme}>
      <span className="theme-switch-orbit" aria-hidden="true"/>
      <span className="theme-switch-icon" aria-hidden="true">
        <Sun size={19} className="theme-sun"/>
        <Moon size={19} className="theme-moon"/>
      </span>
    </button>
  );
}
