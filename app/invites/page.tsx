import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "../components/LanguageProvider";
import Site from "../components/Site";
import { ThemeProvider } from "../components/ThemeProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://wedding.invites.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gopika & Haripriyan | Wedding Invitation",
  description:
    "Join us for the wedding of Gopika and Haripriyan on 12 December 2026 at Gourinandanam Auditorium, Aryakkara, Muhamma.",
  alternates: {
    canonical: "/invites",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "/invites",
    siteName: "Gopika & Haripriyan",
    title: "Gopika & Haripriyan | Wedding Invitation",
    description:
      "Join us for the wedding of Gopika and Haripriyan on 12 December 2026 at Gourinandanam Auditorium, Aryakkara, Muhamma.",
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
    title: "Gopika & Haripriyan | Wedding Invitation",
    description:
      "Join us for the wedding of Gopika and Haripriyan on 12 December 2026 at Gourinandanam Auditorium, Aryakkara, Muhamma.",
    images: ["/images/og.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function InvitationPage() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ThemeProvider>
          <Site />
        </ThemeProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
