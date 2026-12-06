"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "./ThemeProvider";
import { shared } from "../content";

/**
 * Landing page for the wedding invitation — an elegant "You're Invited"
 * hero in the spirit of the original design, with a preloader and entrance
 * animations. The "View Invitation" button sends the visitor to the full
 * invitation at `/`, which plays its own hero/reveal animations.
 */
export default function Landing() {
  const { theme } = useTheme();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  const themedClass = `theme-${theme} overflow-x-hidden font-serif`;

  const viewInvitation = () => {
    router.push("/invites");
  };

  return (
    <div className={themedClass}>
      {/* Preloader */}
      <div
        aria-hidden={!loading}
        className={`fixed inset-0 z-[80] flex items-center justify-center bg-cream transition-opacity duration-700 ${
          loading ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <p className="font-script text-6xl text-forest sm:text-7xl">G &amp; H</p>
      </div>

      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-cream px-6 py-24 text-center">
        <div
          className="hero-rise text-center"
          style={{ animationDelay: "150ms" }}
        >
          <p className="text-gold text-[10px] uppercase tracking-[0.45em]">
            You&apos;re Invited
          </p>
        </div>

        <div
          className="hero-rise mt-6 text-center"
          style={{ animationDelay: "350ms" }}
        >
          <p className="font-serif text-xl text-ink/70">To the wedding of</p>
        </div>

        <div
          className="hero-rise mt-10 grid w-full max-w-md grid-cols-2 gap-6"
          style={{ animationDelay: "500ms" }}
        >
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={shared.brideImage}
              alt=""
              fill
              priority
              sizes="50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={shared.groomImage}
              alt=""
              fill
              priority
              sizes="50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div
          className="hero-rise mt-8 text-center"
          style={{ animationDelay: "650ms" }}
        >
          <h1 className="font-script text-5xl leading-tight text-forest sm:text-6xl">
            Gopika &amp; Haripriyan
          </h1>
        </div>

        <div
          className="hero-rise mt-8 text-center"
          style={{ animationDelay: "800ms" }}
        >
          <p className="text-gold text-[10px] uppercase tracking-[0.45em]">
            Wedding
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-forest sm:text-5xl">
            Saturday, 12 December 2026
          </h2>
          <p className="mt-3 font-serif text-xl text-ink/70">11:55 AM</p>
        </div>

        <div
          className="hero-rise mt-12 text-center"
          style={{ animationDelay: "950ms" }}
        >
          <button
            type="button"
            onClick={viewInvitation}
            className="inline-flex items-center gap-3 border border-forest px-8 py-3 text-[10px] uppercase tracking-[0.35em] text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            View Invitation
          </button>
          <p className="mt-6 font-serif text-lg text-ink/60">
            A love story worth celebrating — your invitation is inside
          </p>
        </div>
      </section>
    </div>
  );
}
