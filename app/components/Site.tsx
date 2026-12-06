"use client";

import ClassicInvitation from "./ClassicInvitation";
import Invitation from "./Invitation";
import { useTheme } from "./ThemeProvider";

/**
 * Renders whichever edition the visitor picked with the theme button.
 */
export default function Site() {
  const { theme } = useTheme();

  return theme === "mono" ? <Invitation /> : <ClassicInvitation />;
}
