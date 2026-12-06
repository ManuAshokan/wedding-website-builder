"use client";

import { motion } from "framer-motion";
import { languageOptions } from "../content";
import { GlobeIcon } from "./Icons";
import { useLanguage } from "./LanguageProvider";

type LanguageToggleProps = {
  tone?: "light" | "dark";
  className?: string;
};

/**
 * One compact button that flips between the two languages. The label shows
 * the language you will get, so it reads like the theme icon next to it.
 */
export default function LanguageToggle({
  tone = "light",
  className = "",
}: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();
  const next = lang === "ml" ? "en" : "ml";
  const target =
    languageOptions.find((option) => option.code === next) ?? languageOptions[0];

  const label = `Switch to ${target.label}`;

  return (
    <motion.button
      type="button"
      onClick={() => setLang(target.code)}
      whileTap={{ scale: 0.9 }}
      aria-label={label}
      title={label}
      className={`flex h-10 shrink-0 items-center gap-1.5 border px-3 transition-colors ${
        tone === "light"
          ? "border-ivory/30 text-ivory/80 hover:border-ivory hover:text-ivory"
          : "border-ink/20 text-ink/60 hover:border-ink hover:text-ink"
      } ${className}`}
    >
      <GlobeIcon className="h-4 w-4" />
      <span className="text-[10px] uppercase tracking-[0.2em]">
        {target.short}
      </span>
    </motion.button>
  );
}
