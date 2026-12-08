"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { content, fixedHeadings, shared, type Content } from "../content";
import Countdown from "./Countdown";
import Gallery from "./Gallery";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "./LanguageProvider";
import Reveal from "./Reveal";
import RsvpForm from "./RsvpForm";

const EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_DURATION = 1.2;

function Ornament({
  className = "",
  align = "center",
}: {
  className?: string;
  align?: "center" | "start" | "responsive";
}) {
  const alignClass =
    align === "start"
      ? "justify-start"
      : align === "responsive"
        ? "justify-center lg:justify-start"
        : "justify-center";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 ${alignClass} ${className}`}
    >
      <span className="h-px w-12 bg-current opacity-40" />
      <span className="text-xs">✦</span>
      <span className="h-px w-12 bg-current opacity-40" />
    </div>
  );
}

function DetailIcon({
  icon,
}: {
  icon: Content["details"]["cards"][number]["icon"];
}) {
  const className =
    "h-7 w-7 text-gold transition-transform duration-500 group-hover:scale-110";

  if (icon === "calendar") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className={className}
      >
        <rect x="3.5" y="5" width="17" height="16" rx="1" />
        <path d="M3.5 9.5h17M8 3v4M16 3v4" />
        <path d="M7.5 13h2M11 13h2M14.5 13h2M7.5 16.5h2M11 16.5h2" />
      </svg>
    );
  }

  if (icon === "rings") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className={className}
      >
        <circle cx="9.5" cy="13" r="5" />
        <circle cx="14.5" cy="13" r="5" />
        <path d="M12 4.5 10.5 6h3L12 4.5Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      className={className}
    >
      <path d="M4 21V9l8-5 8 5v12" />
      <path d="M9.5 21v-6h5v6M2.5 21h19" />
    </svg>
  );
}

function PhoneLinks() {
  return (
    <p className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 lg:justify-start">
      {shared.phones.map((phone) => (
        <a
          key={phone}
          href={`tel:+91${phone}`}
          className="text-lg text-ink transition-colors hover:text-gold"
        >
          {phone}
        </a>
      ))}
    </p>
  );
}

export default function ClassicInvitation() {
  const { lang } = useLanguage();
  const t = content[lang];
  const isMalayalam = lang === "ml";

  const kicker = isMalayalam
    ? "text-xs tracking-[0.12em]"
    : "text-[10px] uppercase tracking-[0.45em]";

  return (
    <div
      className={`theme-classic overflow-x-hidden ${
        isMalayalam ? "font-malayalam" : "font-serif"
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded bg-forest px-4 py-2 text-cream focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
      >
        {isMalayalam ? "ഉള്ളടക്കത്തിലേക്ക്" : "Skip to content"}
      </a>

      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="home"
        className="relative flex min-h-[100svh] flex-col overflow-hidden bg-forest"
      >
        <picture>
          <source media="(min-width: 1024px)" srcSet={shared.heroImageWide} />
          <img
            src={shared.heroImage}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="slow-zoom absolute inset-0 h-full w-full object-cover object-[50%_18%] lg:object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest-deep/40 to-forest-deep/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(24,31,25,0.5),rgba(24,31,25,0.05)_70%)]" />

        <header className="relative z-20 flex items-center justify-between gap-4 px-5 py-5 sm:px-10 sm:py-6">
          <a
            href="#home"
            aria-label="Back to top — G & H"
            className="font-script keep-script text-2xl text-ivory sm:text-3xl"
          >
            {fixedHeadings.monogram}
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {[
              { label: "Invitation", href: "#invitation" },
              { label: "Gallery", href: "#gallery" },
              { label: "Details", href: "#details" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[10px] uppercase tracking-[0.32em] text-ivory/75 transition-colors hover:text-gold-light"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle tone="light" />
            <LanguageToggle tone="light" />
          </div>
        </header>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-32 pt-10 text-center sm:pb-24">
          <motion.p
            className={`${kicker} text-ivory/75`}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: HERO_DURATION, ease: EASE, delay: 0.15 }}
          >
            {t.hero.kicker}
          </motion.p>

          <motion.h1
            className={`mt-6 font-script leading-[1.15] text-ivory [text-shadow:0_1px_2px_rgba(0,0,0,0.35),0_10px_45px_rgba(20,26,21,0.75)] ${
              isMalayalam
                ? "text-5xl sm:text-7xl lg:text-8xl"
                : "text-6xl sm:text-8xl lg:text-9xl"
            }`}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: HERO_DURATION, ease: EASE, delay: 0.35 }}
          >
            {t.names.bride}{" "}
            <span className="mx-3 inline-block align-middle font-serif text-4xl italic text-gold-light sm:mx-5 sm:text-5xl lg:text-6xl">
              &amp;
            </span>{" "}
            {t.names.groom}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: HERO_DURATION, ease: EASE }}
          >
            <Ornament className="mt-8 text-gold-light" />
          </motion.div>
          <motion.p
            className={`mt-8 text-xs text-ivory/85 sm:text-sm ${
              isMalayalam
                ? "tracking-[0.12em]"
                : "uppercase tracking-[0.42em]"
            }`}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: HERO_DURATION, ease: EASE, delay: 0.6 }}
          >
            {t.hero.date}
          </motion.p>
          <motion.p
            className={`mt-3 text-[11px] text-ivory/55 ${
              isMalayalam ? "tracking-[0.04em]" : "uppercase tracking-[0.4em]"
            }`}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: HERO_DURATION, ease: EASE, delay: 0.7 }}
          >
            {t.hero.venue}
          </motion.p>
        </div>

        <div className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
          <span className="text-[9px] uppercase tracking-[0.4em] text-ivory/50">
            {t.hero.scroll}
          </span>
          <span className="flex h-10 w-5 items-start justify-center rounded-full border border-ivory/35 p-1.5">
            <span className="scroll-cue h-1.5 w-1.5 rounded-full bg-gold-light" />
          </span>
        </div>
      </section>

      <main id="main">
        {/* ---------------------------------------------------------------- */}
        {/* Invitation                                                       */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="invitation"
          className="scroll-mt-16 bg-ivory px-6 py-24 sm:py-32"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <Reveal className="relative mx-auto w-full max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src={shared.brideImage}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-bottom"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 hidden h-full w-full border border-gold/50 sm:block"
              />
            </Reveal>

            <Reveal delay={120} className="min-w-0 text-center lg:text-left">
              <p className={`${kicker} text-gold`}>{t.invitation.kicker}</p>
              <h2 className="mt-5 font-serif text-3xl font-light leading-snug text-forest sm:text-5xl">
                {t.invitation.heading}
              </h2>
              <Ornament className="mt-7 text-gold" align="responsive" />
              <div className="mt-7 space-y-2 text-lg leading-relaxed text-ink/75 sm:text-xl">
                <p className="text-gold">{t.invitation.lead}</p>
                {t.invitation.parents.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="pt-2 text-[10px] uppercase tracking-[0.35em] text-ink/70">
                  {t.invitation.phoneLabel}
                </p>
                <PhoneLinks />
              </div>
              <div className="mt-8 text-lg leading-relaxed text-gold">
                <p>{t.invitation.closing}</p>
                <p className="mt-1">{t.invitation.hosts}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Countdown                                                        */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative overflow-hidden bg-forest px-6 py-24 text-cream sm:py-28">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_50%_0%,rgba(216,189,141,0.18),transparent_55%)]"
          />
          <Reveal className="relative mx-auto max-w-3xl text-center">
            <p className="keep-serif text-[10px] uppercase tracking-[0.45em] text-gold-light/80">
              {fixedHeadings.countdownKicker}
            </p>
            <p className="mt-3 font-script keep-script text-4xl text-gold-light sm:text-5xl">
              {fixedHeadings.countdownHeading}
            </p>
            <div className="mt-12">
              <Countdown target={shared.dateISO} />
            </div>
            <p className="mt-10 text-[10px] uppercase tracking-[0.4em] text-cream/45">
              {t.countdown.note}
            </p>
          </Reveal>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Groom                                                            */}
        {/* ---------------------------------------------------------------- */}
        <section className="bg-cream px-6 py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <Reveal className="order-2 min-w-0 text-center lg:order-1 lg:text-left">
              <p className={`${kicker} text-gold-strong`}>{t.groom.kicker}</p>
              <h2
                className={`mt-5 font-script leading-tight text-forest ${
                  isMalayalam ? "text-4xl sm:text-6xl" : "text-5xl sm:text-6xl"
                }`}
              >
                {t.groom.heading}
              </h2>
              <Ornament className="mt-7 text-gold" align="responsive" />
              <div className="mt-7 space-y-4 text-lg leading-relaxed text-ink/75">
                <p>{t.groom.address}</p>
                <p>{t.groom.parents}</p>
                <p className="font-script text-3xl text-gold">
                  {t.groom.relation}
                </p>
              </div>
            </Reveal>

            <Reveal delay={120} className="order-1 mx-auto w-full max-w-md lg:order-2">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src={shared.groomImage}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 hidden h-full w-full border border-gold/50 sm:block"
              />
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Gallery                                                          */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="gallery"
          className="scroll-mt-16 bg-ivory px-6 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <p className={`${kicker} text-gold`}>{t.gallery.kicker}</p>
              <h2 className="mt-6 font-script keep-script text-5xl leading-tight text-forest sm:text-6xl">
                {fixedHeadings.galleryHeading}
              </h2>
              <Ornament className="mt-8 text-gold" />
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
                {t.gallery.intro}
              </p>
            </Reveal>

            <Reveal className="mt-14" delay={100}>
              <Gallery />
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Details                                                          */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="details"
          className="scroll-mt-16 bg-cream px-6 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <p className={`${kicker} text-gold-strong`}>{t.details.kicker}</p>
              <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-forest sm:text-5xl">
                {t.details.heading}
              </h2>
              <Ornament className="mt-8 text-gold" />
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {t.details.cards.map((card, index) => (
                <Reveal key={card.label} delay={index * 110}>
                  <article className="group flex h-full flex-col items-center border border-ink/10 bg-ivory/70 px-8 py-10 text-center transition-colors duration-500 hover:border-gold/60 hover:bg-ivory">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/35">
                      <DetailIcon icon={card.icon} />
                    </span>
                    <h3 className="mt-6 font-script text-3xl text-forest">
                      {card.label}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="my-5 h-px w-10 bg-gold/30"
                    />
                    {card.lines.map((line, lineIndex) => (
                      <p
                        key={line}
                        className={
                          lineIndex === 0
                            ? "text-lg leading-snug text-ink"
                            : "mt-1 text-sm text-ink/70"
                        }
                      >
                        {line}
                      </p>
                    ))}
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 text-center">
              <a
                href={shared.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-forest px-8 py-3 text-[10px] uppercase tracking-[0.35em] text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                {t.details.mapCta}
                <span aria-hidden="true">→</span>
              </a>
              <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-ink/70">
                {t.details.departureLabel}
              </p>
              <p className="mt-2 font-script text-3xl text-gold">
                {t.details.departureValue}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Welcome + RSVP                                                   */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="rsvp"
          className="scroll-mt-16 bg-forest px-6 py-24 text-cream sm:py-32"
        >
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-5 lg:gap-20">
            <Reveal className="min-w-0 lg:col-span-2">
              <p className={`${kicker} text-gold-light/80`}>
                {t.welcome.kicker}
              </p>
              <h2
                className={`mt-5 font-script leading-tight text-ivory ${
                  isMalayalam ? "text-4xl sm:text-6xl" : "text-5xl sm:text-6xl"
                }`}
              >
                {t.welcome.heading}
              </h2>
              <Ornament className="mt-8 text-gold-light" align="start" />
              <p className="mt-8 max-w-md text-lg leading-relaxed text-cream/70">
                {t.welcome.body}
              </p>

              <div className="mt-10 space-y-6 text-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light/90">
                    {t.welcome.hostsLabel}
                  </p>
                  <p className="mt-1 text-lg text-cream/85">
                    {t.welcome.hosts}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light/90">
                    {t.welcome.regardsLabel}
                  </p>
                  {t.welcome.regards.map((line) => (
                    <p key={line} className="mt-1 text-lg text-cream/85">
                      {line}
                    </p>
                  ))}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light/90">
                    {t.rsvp.contactLabel}
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-lg text-cream/85">
                    {shared.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+91${phone}`}
                        className="transition-colors hover:text-gold-light"
                      >
                        {phone}
                      </a>
                    ))}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="min-w-0 lg:col-span-3" delay={120}>
              <div
                id="rsvp-form"
                className="bg-ivory p-7 text-ink shadow-2xl shadow-forest-deep/40 sm:p-10"
              >
                <p className="keep-serif text-[10px] uppercase tracking-[0.45em] text-gold">
                  {fixedHeadings.rsvpKicker}
                </p>
                <h2 className="mt-3 font-script keep-script text-4xl leading-tight text-forest sm:text-5xl">
                  {fixedHeadings.rsvpHeading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink/60">
                  {t.rsvp.body}
                </p>
                <div className="mt-8">
                  <RsvpForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                             */}
      {/* ------------------------------------------------------------------ */}
      <footer className="bg-forest-deep px-6 py-16 text-center text-cream">
        <p className="font-script text-3xl text-gold-light sm:text-4xl">
          {t.names.bride} &amp; {t.names.groom}
        </p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.45em] text-cream/70">
          {t.hero.date}
        </p>
        <p className="mt-6 text-sm tracking-[0.08em] text-cream/70">
          {t.footer.withLove} · {t.footer.regards}
        </p>
        <div
          aria-hidden="true"
          className="mx-auto mt-8 h-px w-16 bg-cream/20"
        />
        <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-cream/70">
          {t.hero.venue}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ThemeToggle tone="light" />
          <LanguageToggle tone="light" />
        </div>
      </footer>
    </div>
  );
}
