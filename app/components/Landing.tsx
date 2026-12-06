"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { useMusic } from "./MusicProvider";
import { shared } from "../content";

const EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Landing page for the wedding invitation — an elegant "You're Invited"
 * hero in the spirit of the original design, with a preloader and entrance
 * animations. The "View Invitation" button sends the visitor to the full
 * invitation at `/invites`, which plays its own hero/reveal animations.
 */
export default function Landing() {
  const { theme } = useTheme();
  const router = useRouter();
  const { play } = useMusic();
  const [loading, setLoading] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  const themedClass = `theme-${theme} overflow-x-hidden font-serif`;

  const viewInvitation = () => {
    play();
    router.push("/invites");
  };

  // Staggered hero entrance.
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.18, delayChildren: 0.25 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: EASE },
    },
  };

  const reduced = prefersReducedMotion;

  return (
    <div className={themedClass}>
      {/* Preloader */}
      <motion.div
        aria-hidden={!loading}
        className={`fixed inset-0 z-[80] flex items-center justify-center bg-cream ${
          loading ? "" : "pointer-events-none"
        }`}
        initial={false}
        animate={{ opacity: reduced ? 1 : loading ? 1 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        <motion.p
          className="font-script text-6xl text-forest sm:text-7xl"
          initial={reduced ? false : { opacity: 0, scale: 0.85, y: 18 }}
          animate={reduced ? false : { opacity: 1, scale: 1, y: 0 }}
          transition={
            reduced
              ? undefined
              : { duration: 1.6, ease: EASE, delay: 0.15 }
          }
        >
          G &amp; H
        </motion.p>
      </motion.div>

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cream px-6 py-24 text-center"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-32 pt-10 text-center sm:pb-24"
        >
          <motion.p
            variants={item}
            className="text-gold text-[10px] uppercase tracking-[0.45em]"
          >
            You&apos;re Invited
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 text-center font-serif text-xl text-ink/70"
          >
            To the wedding of
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 grid w-full max-w-md grid-cols-2 gap-6"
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
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 text-center"
          >
            <motion.h1
              className="font-script text-5xl leading-tight text-forest sm:text-6xl"
            >
              Gopika &amp; Haripriyan
            </motion.h1>
          </motion.div>

          <motion.div variants={item} className="mt-8 text-center">
            <p className="text-gold text-[10px] uppercase tracking-[0.45em]">
              Wedding
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-forest sm:text-5xl">
              Saturday, 12 December 2026
            </h2>
            <p className="mt-3 font-serif text-xl text-ink/70">11:55 AM</p>
          </motion.div>

          <motion.div variants={item} className="mt-12 text-center">
            <motion.button
              type="button"
              onClick={viewInvitation}
              whileHover={reduced ? undefined : { scale: 1.03 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-3 border border-forest px-8 py-3 text-[10px] uppercase tracking-[0.35em] text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              View Invitation
            </motion.button>
            <p className="mt-6 font-serif text-lg text-ink/60">
              A love story worth celebrating — your invitation is inside
            </p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
