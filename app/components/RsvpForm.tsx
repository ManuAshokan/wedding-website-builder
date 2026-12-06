"use client";

import { useState, type FormEvent } from "react";
import { content } from "../content";
import { useLanguage } from "./LanguageProvider";

type Response = {
  name: string;
  attending: boolean;
};

export default function RsvpForm() {
  const { lang } = useLanguage();
  const copy = content[lang].rsvp;
  const labels = copy.labels;
  const placeholders = copy.placeholders;

  const [response, setResponse] = useState<Response | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();

    setResponse({
      name: name || (lang === "ml" ? "അതിഥി" : "friend"),
      attending: data.get("attendance") === "yes",
    });
  }

  if (response) {
    const message = (
      response.attending ? labels.thanksAccept : labels.thanksDecline
    ).replace("{name}", response.name);

    return (
      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
        <span className="text-4xl text-gold">✦</span>
        <p className="mt-6 font-script text-5xl leading-tight text-forest">
          {labels.thanksHeading}
        </p>
        <p className="mt-4 max-w-sm text-lg leading-relaxed text-ink/70">
          {message}
        </p>
        <button
          type="button"
          onClick={() => setResponse(null)}
          className="mt-8 text-[10px] uppercase tracking-[0.35em] text-gold underline-offset-4 hover:underline"
        >
          {labels.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="rsvp-name"
            className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-ink/60"
          >
            {labels.name}
          </label>
          <input
            id="rsvp-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={placeholders.name}
            className="w-full border-b border-ink/20 bg-transparent py-2 text-lg text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-gold"
          />
        </div>

        <div>
          <label
            htmlFor="rsvp-phone"
            className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-ink/60"
          >
            {labels.phone}
          </label>
          <input
            id="rsvp-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder={placeholders.phone}
            className="w-full border-b border-ink/20 bg-transparent py-2 text-lg text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-gold"
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-[10px] uppercase tracking-[0.3em] text-ink/60">
          {labels.attendance}
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center gap-3 border border-ink/15 px-4 py-3 text-sm transition has-[:checked]:border-gold has-[:checked]:bg-gold/10">
            <input
              type="radio"
              name="attendance"
              value="yes"
              required
              className="accent-ink"
            />
            <span>{labels.accept}</span>
          </label>
          <label className="flex cursor-pointer items-center gap-3 border border-ink/15 px-4 py-3 text-sm transition has-[:checked]:border-gold has-[:checked]:bg-gold/10">
            <input
              type="radio"
              name="attendance"
              value="no"
              required
              className="accent-ink"
            />
            <span>{labels.decline}</span>
          </label>
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="rsvp-guests"
          className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-ink/60"
        >
          {labels.guests}
        </label>
        <select
          id="rsvp-guests"
          name="guests"
          defaultValue="2"
          className="w-full appearance-none border-b border-ink/20 bg-transparent py-2 text-lg text-ink outline-none transition-colors focus:border-gold"
        >
          {[1, 2, 3, 4, 5].map((count) => (
            <option key={count} value={count}>
              {count} {count === 1 ? labels.guest : labels.guestsPlural}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="rsvp-message"
          className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-ink/60"
        >
          {labels.message}{" "}
          <span className="normal-case tracking-normal text-ink/35">
            {labels.optional}
          </span>
        </label>
        <textarea
          id="rsvp-message"
          name="message"
          rows={3}
          placeholder={placeholders.message}
          className="w-full resize-none border-b border-ink/20 bg-transparent py-2 text-lg text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-gold"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-forest px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-cream transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {labels.submit}
      </button>
    </form>
  );
}
