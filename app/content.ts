export type Language = "ml" | "en";

export const languageOptions = [
  { code: "ml" as const, label: "മലയാളം", short: "ML" },
  { code: "en" as const, label: "English", short: "EN" },
];

/** Details that never change between languages. */
export const shared = {
  dateISO: "2026-12-12T11:55:00+05:30",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Sourinandanam+Auditorium+Aryakkara+Muhamma",
  phones: ["9605082114", "9446211449"],
  gallery: [
    "/images/optimized/maj00768.jpg",
    "/images/optimized/maj00629.jpg",
    "/images/optimized/maj00445.jpg",
    "/images/optimized/maj00590.jpg",
    "/images/optimized/maj00001.jpg",
    "/images/optimized/maj00538.jpg",
    "/images/optimized/maj00409.jpg",
  ],
  heroImage: "/images/optimized/maj00768.jpg",
  brideImage: "/images/optimized/maj00590.jpg",
  groomImage: "/images/optimized/maj00001.jpg",
} as const;

type DetailIcon = "calendar" | "rings" | "venue";

export type Content = {
  hero: {
    kicker: string;
    date: string;
    venue: string;
    scroll: string;
  };
  names: { bride: string; groom: string };
  invitation: {
    kicker: string;
    heading: string;
    lead: string;
    parents: string[];
    phoneLabel: string;
    closing: string;
    hosts: string;
  };
  countdown: {
    kicker: string;
    heading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    note: string;
  };
  groom: {
    kicker: string;
    heading: string;
    address: string;
    parents: string;
    relation: string;
  };
  details: {
    kicker: string;
    heading: string;
    cards: { icon: DetailIcon; label: string; lines: string[] }[];
    mapCta: string;
    departureLabel: string;
    departureValue: string;
  };
  welcome: {
    kicker: string;
    heading: string;
    body: string;
    hostsLabel: string;
    hosts: string;
    regardsLabel: string;
    regards: string[];
  };
  gallery: {
    kicker: string;
    heading: string;
    intro: string;
    alts: string[];
  };
  rsvp: {
    kicker: string;
    heading: string;
    body: string;
    contactLabel: string;
    labels: {
      name: string;
      phone: string;
      attendance: string;
      accept: string;
      decline: string;
      guests: string;
      guest: string;
      guestsPlural: string;
      message: string;
      optional: string;
      submit: string;
      thanksHeading: string;
      thanksAccept: string;
      thanksDecline: string;
      again: string;
    };
    placeholders: { name: string; phone: string; message: string };
  };
  footer: {
    withLove: string;
    regards: string;
  };
};

export const content: Record<Language, Content> = {
  ml: {
    hero: {
      kicker: "വിവാഹ ക്ഷണം",
      date: "2026 ഡിസംബർ 12 · ശനി",
      venue: "സൗരിനന്ദനം ഓഡിറ്റോറിയം, മുഹമ്മ",
      scroll: "താഴേക്ക്",
    },
    names: { bride: "ഗോപിക", groom: "ഹരിപ്രിയൻ" },
    invitation: {
      kicker: "ക്ഷണം",
      heading: "ഗോപികയുടെ വിവാഹം",
      lead: "പ്രിയപ്പെട്ടവരേ,",
      parents: [
        "തിലകപ്പൻ ടി. വി. & ബിന്ദു പി.",
        "തയ്യിടവെളി, കണ്ണങ്കര പി. ഒ., തണ്ണീർമുക്കം",
        "എന്നിവരുടെ മകൾ",
      ],
      phoneLabel: "ഫോൺ",
      closing: "സ്നേഹപൂർവ്വം,",
      hosts: "തിലകപ്പൻ ടി. വി. & ബിന്ദു പി., തയ്യിടവെളി, തണ്ണീർമുക്കം",
    },
    countdown: {
      kicker: "വിവാഹ ദിനത്തിലേക്ക്",
      heading: "ഇനി എത്ര ദിവസം?",
      days: "ദിവസം",
      hours: "മണിക്കൂർ",
      minutes: "മിനിറ്റ്",
      seconds: "സെക്കൻഡ്",
      note: "2026 ഡിസംബർ 12 · ശനി",
    },
    groom: {
      kicker: "വരൻ",
      heading: "ഹരിപ്രിയൻ",
      address: "ചിറക്കൽ ഹൗസ്, പടുപ്പ്, ശങ്കരമാടി പി. ഒ., കാസർഗോഡ്",
      parents:
        "പരേതനായ കെ. ബാലകൃഷ്ണന്റെയും ശ്രീമതി ഡി. ശ്യാമളയുടെയും മകൻ",
      relation: "ആണ് വരൻ.",
    },
    details: {
      kicker: "വിവരങ്ങൾ",
      heading: "തീയതിയും വേദിയും",
      cards: [
        {
          icon: "calendar",
          label: "തീയതി",
          lines: ["2026 ഡിസംബർ 12", "(1202 വൃശ്ചികം 26) ശനി"],
        },
        {
          icon: "rings",
          label: "മുഹൂർത്തം",
          lines: ["പകൽ 11:55 – 12:25", "ശുഭമുഹൂർത്തത്തിൽ"],
        },
        {
          icon: "venue",
          label: "സ്ഥലം",
          lines: ["സൗരിനന്ദനം ഓഡിറ്റോറിയം", "ആര്യക്കര, മുഹമ്മ"],
        },
      ],
      mapCta: "മാപ്പിൽ കാണുക",
      departureLabel: "വിവാഹവേദിയിലേക്ക് പുറപ്പെടുന്ന സമയം",
      departureValue: "രാവിലെ 10 മണി",
    },
    welcome: {
      kicker: "സ്വാഗതം",
      heading: "ഞങ്ങളോടൊപ്പം ചേരൂ",
      body: "പ്രസ്തുത മംഗളകർമ്മത്തിലും തുടർന്നുള്ള സൽക്കാരത്തിലും താങ്കളുടെ സകുടുംബ സാന്നിധ്യം സാദരം ക്ഷണിച്ചുകൊള്ളുന്നു.",
      hostsLabel: "വധുവിന്റെ വീട്ടുകാർ",
      hosts: "തിലകപ്പൻ ടി. വി. & ബിന്ദു പി., തയ്യിടവെളി, തണ്ണീർമുക്കം",
      regardsLabel: "ഉപചാരപൂർവ്വം:",
      regards: ["സരോജിനി വാസുദേവൻ", "ഗോകുൽ ടി."],
    },
    gallery: {
      kicker: "ഓർമ്മകൾ",
      heading: "ഞങ്ങളുടെ ഓർമ്മച്ചിത്രങ്ങൾ",
      intro: "ഞങ്ങളുടെ യാത്രയിലെ ചില മനോഹര നിമിഷങ്ങൾ.",
      alts: [
        "ബീച്ചിൽ ഒരുമിച്ച് നിൽക്കുന്ന ഗോപികയും ഹരിപ്രിയനും",
        "കൈകോർത്ത് നടക്കുന്ന ദമ്പതികൾ",
        "കൈകൾ കോർത്തുപിടിച്ചിരിക്കുന്ന ദൃശ്യം",
        "കടലരികിൽ ഒരു ശാന്ത നിമിഷം",
        "ബീച്ചിൽ കൈകോർത്ത് നിൽക്കുന്ന ദമ്പതികൾ",
        "മണലിൽ ഒരുമിച്ച് നിൽക്കുന്ന ദൃശ്യം",
        "വൈകുന്നേരം ബീച്ചിലൂടെ നടക്കുന്ന ദമ്പതികൾ",
      ],
    },
    rsvp: {
      kicker: "അറിയിപ്പ്",
      heading: "താങ്കൾ വരുമോ?",
      body: "താങ്കളുടെ സാന്നിധ്യം ഞങ്ങൾക്ക് വലിയ സന്തോഷമാണ്. ദയവായി വിവരം അറിയിക്കുക.",
      contactLabel: "വിവരങ്ങൾക്ക്",
      labels: {
        name: "പേര്",
        phone: "ഫോൺ",
        attendance: "താങ്കൾ വരുമോ?",
        accept: "സന്തോഷത്തോടെ വരുന്നു",
        decline: "വരാൻ സാധിക്കില്ല",
        guests: "അതിഥികൾ",
        guest: "അതിഥി",
        guestsPlural: "അതിഥികൾ",
        message: "സന്ദേശം",
        optional: "(നിർബന്ധമില്ല)",
        submit: "അയക്കുക",
        thanksHeading: "നന്ദി",
        thanksAccept:
          "താങ്കളെ കാണാൻ കാത്തിരിക്കുന്നു, {name}. മറുപടി രേഖപ്പെടുത്തിയിരിക്കുന്നു.",
        thanksDecline: "താങ്കളെ മിസ് ചെയ്യും, {name}. അറിയിച്ചതിന് നന്ദി.",
        again: "വീണ്ടും അറിയിക്കുക",
      },
      placeholders: {
        name: "താങ്കളുടെ പേര്",
        phone: "ഫോൺ നമ്പർ",
        message: "ആശംസകൾ, ഓർമ്മകൾ…",
      },
    },
    footer: {
      withLove: "സ്നേഹപൂർവ്വം",
      regards: "ഉപചാരപൂർവ്വം: സരോജിനി വാസുദേവൻ, ഗോകുൽ ടി.",
    },
  },

  en: {
    hero: {
      kicker: "Wedding Invitation",
      date: "Saturday, 12 December 2026",
      venue: "Sourinandanam Auditorium, Muhamma",
      scroll: "Scroll",
    },
    names: { bride: "Gopika", groom: "Haripriyan" },
    invitation: {
      kicker: "The Invitation",
      heading: "Gopika’s wedding",
      lead: "Dear family and friends,",
      parents: [
        "Thilakappan T. V. & Bindu P.",
        "Thayyidaveli, Kannankara P.O., Thanneermukkam",
        "are delighted to announce the wedding of their daughter",
      ],
      phoneLabel: "Phone",
      closing: "With love,",
      hosts: "Thilakappan T. V. & Bindu P., Thayyidaveli, Thanneermukkam",
    },
    countdown: {
      kicker: "Counting down",
      heading: "Until we celebrate",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      note: "Saturday, 12 December 2026",
    },
    groom: {
      kicker: "The Groom",
      heading: "Haripriyan",
      address: "Chirakkal House, Paduppu, Sankaramadi P.O., Kasaragod",
      parents:
        "Son of the late K. Balakrishnan and Smt. D. Shyamala",
      relation: "is the groom.",
    },
    details: {
      kicker: "The Details",
      heading: "Date & venue",
      cards: [
        {
          icon: "calendar",
          label: "Date",
          lines: ["12 December 2026", "26 Vrishchikam 1202 · Saturday"],
        },
        {
          icon: "rings",
          label: "Muhurtham",
          lines: ["11:55 AM – 12:25 PM", "Auspicious muhurtham"],
        },
        {
          icon: "venue",
          label: "Venue",
          lines: ["Sourinandanam Auditorium", "Aryakkara, Muhamma"],
        },
      ],
      mapCta: "View on map",
      departureLabel: "Departure to the wedding venue",
      departureValue: "10:00 AM",
    },
    welcome: {
      kicker: "Welcome",
      heading: "Join us in celebration",
      body: "We cordially invite you and your family to grace the wedding ceremony and the reception that follows.",
      hostsLabel: "Bride’s family",
      hosts: "Thilakappan T. V. & Bindu P., Thayyidaveli, Thanneermukkam",
      regardsLabel: "With regards:",
      regards: ["Sarojini Vasudevan", "Gokul T."],
    },
    gallery: {
      kicker: "Moments",
      heading: "A few of our favourite moments",
      intro: "Glimpses from the journey that brought us here.",
      alts: [
        "Gopika and Haripriyan embracing on the beach",
        "The couple walking hand in hand along the shoreline",
        "A close-up of the couple holding hands",
        "A quiet moment together by the sea",
        "The couple holding hands on the shore",
        "Standing together on the sand",
        "Walking along the beach at dusk",
      ],
    },
    rsvp: {
      kicker: "RSVP",
      heading: "Will you join us?",
      body: "Your presence would mean the world to us. Please let us know if you can make it.",
      contactLabel: "Questions",
      labels: {
        name: "Full name",
        phone: "Phone",
        attendance: "Will you be joining us?",
        accept: "Joyfully accepts",
        decline: "Regretfully declines",
        guests: "Guests",
        guest: "guest",
        guestsPlural: "guests",
        message: "A note for the couple",
        optional: "(optional)",
        submit: "Send response",
        thanksHeading: "Thank you",
        thanksAccept:
          "We can’t wait to celebrate with you, {name}. Your response has been noted.",
        thanksDecline:
          "We’ll miss you, {name} — thank you for letting us know.",
        again: "Send another response",
      },
      placeholders: {
        name: "Your name",
        phone: "Phone number",
        message: "Wishes, memories, or anything we should know…",
      },
    },
    footer: {
      withLove: "With love",
      regards: "With regards: Sarojini Vasudevan, Gokul T.",
    },
  },
};

/**
 * Display headings that stay in English in both languages by design. The
 * Malayalam versions still exist in `content.ml`, but the invitations read
 * these values so the sections keep their English typography.
 */
export const fixedHeadings = {
  monogram: "G & H",
  countdownKicker: content.en.countdown.kicker,
  countdownHeading: content.en.countdown.heading,
  galleryHeading: content.en.gallery.heading,
  rsvpKicker: content.en.rsvp.kicker,
  rsvpHeading: content.en.rsvp.heading,
} as const;
