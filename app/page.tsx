import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import Landing from "./components/Landing";
import { LanguageProvider } from "./components/LanguageProvider";
import { ThemeProvider } from "./components/ThemeProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://wedding.invites.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "You're Invited | Gopika & Haripriyan",
  description:
    "You're invited to the wedding of Gopika and Haripriyan on 12 December 2026 at Gourinandanam Auditorium, Aryakkara, Muhamma.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Gopika & Haripriyan",
    title: "You're Invited | Gopika & Haripriyan",
    description:
      "You're invited to the wedding of Gopika and Haripriyan on 12 December 2026 at Gourinandanam Auditorium, Aryakkara, Muhamma.",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Gopika and Haripriyan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "You're Invited | Gopika & Haripriyan",
    description:
      "You're invited to the wedding of Gopika and Haripriyan on 12 December 2026 at Gourinandanam Auditorium, Aryakkara, Muhamma.",
    images: ["/images/og.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ThemeProvider>
          <Landing />
        </ThemeProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
