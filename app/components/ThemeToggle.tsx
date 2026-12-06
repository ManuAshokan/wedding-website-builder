"use client";

import { motion } from "framer-motion";
import { MoonIcon, SunIcon } from "./Icons";
import { useTheme } from "./ThemeProvider";

type ThemeToggleProps = {
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Switches the whole invitation between the cream & gold and the
 * black & white editions. The icon shows the edition you will get:
 * a moon for black & white, a sun for colour.
 */
export default function ThemeToggle({
  tone = "light",
  className = "",
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isMono = theme === "mono";

  const label = isMono
    ? "Switch to the cream & gold theme"
    : "Switch to the black & white theme";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-pressed={isMono}
      aria-label={label}
      title={label}
      className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
        tone === "light"
          ? "border-ivory/30 text-ivory/80 hover:border-ivory hover:text-ivory"
          : "border-ink/20 text-ink/60 hover:border-ink hover:text-ink"
      } ${className}`}
    >
      {isMono ? (
        <SunIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
      ) : (
        <MoonIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
      )}
    </motion.button>
  );
}
