import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./Icons";

const ThemeToggle = ({ className = "" }) => {
  const [isDark, setIsDark] = useState(false);

  // The inline script in index.html already set the class before paint;
  // just sync React state with it.
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("nfs_theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:bg-raised ${className}`}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      type="button"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};

export default ThemeToggle;
