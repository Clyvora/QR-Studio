import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../lib/theme.jsx";

/** Switches between light and dark. The new theme opens from the button as a growing circle. */
export function ThemeToggle() {
  const context = useTheme();
  if (!context) return null;
  const dark = context.resolved === "dark";
  const next = dark ? "light" : "dark";

  const toggle = (event) => {
    const root = document.documentElement;
    const apply = () => flushSync(() => context.setTheme(next));
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--reveal-x", box.left + box.width / 2 + "px");
    root.style.setProperty("--reveal-y", box.top + box.height / 2 + "px");
    root.dataset.themeSwitch = "";
    document.startViewTransition(apply).finished.finally(() => delete root.dataset.themeSwitch);
  };

  return (
    <button
      type="button"
      className="studio-round"
      onClick={toggle}
      aria-label={"Switch to " + next + " theme"}
    >
      {dark ? <Sun size={19} strokeWidth={1.7} /> : <Moon size={19} strokeWidth={1.7} />}
    </button>
  );
}
