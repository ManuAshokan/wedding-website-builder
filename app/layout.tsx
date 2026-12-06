import type { Viewport } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Noto_Serif_Malayalam,
} from "next/font/google";
import { MusicProvider } from "./components/MusicProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const notoMalayalam = Noto_Serif_Malayalam({
  variable: "--font-noto-malayalam",
  subsets: ["malayalam"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${greatVibes.variable} ${notoMalayalam.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory font-serif text-ink">
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <MusicProvider>{children}</MusicProvider>
      </body>
    </html>
  );
}
