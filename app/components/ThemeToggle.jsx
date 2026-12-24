"use client";
import moonIcon from "@/assets/moon_icon.png";
import sunIcon from "@/assets/sun_icon.png";
import ThemeImage from "./ThemeImage";

const toggleTheme = () => {
  const isDark = document.documentElement.classList.toggle("dark");

  try {
    localStorage.setItem("theme-choice", isDark ? "dark" : "light");
  } catch {
    // Penyimpanan diblokir browser: tema tetap berganti, hanya tidak tersimpan
  }
};

const ThemeToggle = () => (
  <button
    type="button"
    onClick={toggleTheme}
    aria-label="Switch between light and dark mode"
    className="shrink-0 p-2 cursor-pointer"
  >
    <ThemeImage light={moonIcon} dark={sunIcon} className="w-6" />
  </button>
);

export default ThemeToggle;
