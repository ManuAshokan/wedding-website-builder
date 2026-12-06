import { LanguageProvider } from "./components/LanguageProvider";
import Site from "./components/Site";
import { ThemeProvider } from "./components/ThemeProvider";

export default function Home() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <Site />
      </ThemeProvider>
    </LanguageProvider>
  );
}
