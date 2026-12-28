import type { I18nDictionary } from "./types";

export const en: I18nDictionary = {
  seo: {
    title: "Martijn van der Wijst: designer and builder of apps and design systems",
    description:
      "Tech Lead UX at Divotion, working on design systems for clients like BMW Group. Also makes apps and games at Studio Apekooi, such as Blunderbeest.",
    locale: "en_US",
  },
  profile: {
    name: "Martijn van der Wijst",
    role: "Tech Lead UX and frontend architect",
  },
  profileLife: {
    role: "Proud father of two, futsal player and serial hobbyist",
    summary:
      "Outside work I am happiest with my family, or playing futsal with friends, where the drinks afterwards matter as much as the match. There is always a temporary hobby too, like stargazing, baking sourdough or learning the piano. \
Cooking, snowboarding, festivals and movie nights are here to stay. And I research everything to death, whether it is a vacation or a new kettle.",
  },
  header: {
    mainNavigation: "Main navigation",
    skipToMain: "Skip to main content",
    skipToNav: "Skip to navigation",
    close: "Close",
    currentPage: " (current page)",
    menu: {
      label: "Menu",
      aria: "Open menu",
    },
    navigation: {
      label: "Navigation",
    },
    languageToggle: {
      label: "Language",
    },
  },
  hero: {
    headline: ["Designer", "& builder"],
    intro:
      "I am Tech Lead UX at Divotion, working on design systems for clients like BMW Group. On the side I dream up, design and build my own apps and games at Studio Apekooi.",
    ctaDivotion: "Divotion",
    aboutLifeTitle: "Free time",
    flatAlt:
      "Martijn as a flat papercraft sheet: head, shirt and arms with fold lines and glue tabs",
    builtAlt:
      "The same Martijn, now assembled from card, next to a half-open cardboard phone with a monkey on top",
    lifePortraitAlt:
      "Paper Martijn and his two children balancing on a gym bench, with a monkey hanging from a gym ring",
    workLinks: [
      { title: "View my work", url: "#featured" },
      {
        title: "LinkedIn",
        url: "https://www.linkedin.com/in/martijnvanderwijst/",
      },
      {
        title: "GitHub",
        url: "https://github.com/martijn500",
      },
    ],
    lifeLinks: [
      {
        title: "Instagram",
        url: "https://www.instagram.com/martijnvanderwijst/",
      },
      {
        title: "MovieMeter",
        url: "https://www.moviemeter.nl/user/12402",
      },
    ],
    philosophyTitle: "Approach",
    philosophyHeading: ["Order in", "complexity"],
    philosophyText:
      "A digital product should feel obvious to everyone who uses it. And under the hood it should be sturdy enough to grow.",
  },
  studio: {
    navLabel: "My projects",
    title: "Studio Apekooi",
    intro: "My own studio for apps and games. Don't touch the floor. Everything else is allowed.",
    story:
      "Apekooi is what Dutch kids play when the gym is full of ropes and rings and nobody may touch the floor. At the studio I make apps and games by the same rules.",
    visit: "Visit Studio Apekooi",
    url: "https://studioapekooi.com",
    game: {
      title: "Blunderbeest",
      lead: "The crude party game where your two cards come to life, read out loud and happening to one of your friends.",
      scene: {
        src: "/blunderbeest-2-en.webp",
        alt: "Game scene: an airplane passenger next to a toddler behind a drum kit",
      },
      visit: "Visit Blunderbeest",
      url: "https://blunderbeest.app",
      status: "Coming soon to the App Store and Google Play",
    },
  },
  goodbye: {
    title: "See you",
    alt: "The cardboard Martijn waves at you, with a waving monkey on one shoulder",
  },
  openInNewTab: "opens in new tab",
  workTitle: "Client work",
  workIntro: {
    before: "I do this work at",
    link: "Divotion",
    after: ", a bunch of craft-obsessed geeks.",
  },
  caseDetails: "My part and the results",
  roleLabel: "My role",
  contributionsLabel: "What I did",
  resultLabel: "Results",
  cases: [
    {
      id: "bmwgroup",
      title: "Scaling with design tokens",
      startDate: "2022",
      endDate: "2025",
      images: [
        {
          src: "/bmwgroup-1.png",
          alt: "Storybook documentation of the component library, with design tokens and components",
        },
        {
          src: "/bmwgroup-2.png",
          alt: "Figma prototype made with the design system",
        },
        {
          src: "/bmwgroup-3.png",
          alt: "Overview of the token architecture, with tokens for color, typography and spacing",
        },
      ],
      client: "BMW Group",
      summary:
        "I used tokens to make the design system work for multiple brands. Teams work faster and their apps stay consistent.",
      role: "As Tech Lead UX I owned the UX roadmap. I introduced accessibility standards, expanded the design system, coached teams and gave design a voice in the product vision.",
      bullets: [
        "Token architecture for color, typography, spacing, sizes and themes",
        "Figma and Storybook kept in sync and published automatically through CI/CD",
        "Governance and change control for more than 15 apps",
        "Reusable components with clear variants and states",
      ],
      outcomes: [
        "Faster delivery by reusing components and tokens",
        "Lasting alignment between UX, business and development",
        "Fewer inconsistencies across more than 15 apps",
      ],
    },
    {
      id: "alphabet-v1",
      client: "Alphabet (BMW Group)",
      title: "Alphabet Design System",
      startDate: "2020",
      endDate: "2022",
      images: [
        {
          src: "/alphabet-1.png",
          alt: "Overview of components and typographic guidelines",
        },
      ],
      summary:
        "Alphabet moved to a new corporate identity. I brought typography, color and components in line and made accessibility a fixed part of the design system.",
      outcomes: [
        "The same design principles in more than 15 apps",
        "Designed to WCAG 2.1 AA",
        "New features live sooner thanks to reusable patterns",
      ],
    },
    {
      id: "philips-lighting",
      client: "Signify / Philips Lighting",
      title: "Signify Interact",
      startDate: "2015",
      endDate: "2017",
      images: [
        {
          src: "/signify.png",
          alt: "Dashboard showing the energy savings of smart lighting",
        },
      ],
      summary:
        "I shaped the UX architecture and reusable components of Interact, the smart lighting platform. In the design task force I focused on interaction design and usability testing.",
      outcomes: [
        "Reusable UI components for multiple applications",
        "Scalable design and interaction patterns",
        "User insights and UX guidelines translated into working software",
      ],
    },
    {
      id: "ing",
      client: "ING",
      title: "ING Mobile Services Portal",
      startDate: "2013",
      endDate: "2015",
      images: [{ src: "/ing.png", alt: "Examples of the tablet portal" }],
      summary:
        "A tablet portal that lets staff help customers on location. Everything had to be quick and easy to follow on a small touch screen, within the strict rules of a bank.",
      outcomes: [
        "Opening an account on location, without a desktop",
        "Easy to use on large and small screens",
        "Staff work faster and with more confidence",
      ],
    },
  ],
  principles: [
    {
      title: "Clarity over cleverness",
      description: "Plain language and familiar patterns, so you never have to stop and think.",
    },
    {
      title: "System over pages",
      description:
        "I think in tokens, components and clear agreements. That way it still holds together as it grows.",
    },
    {
      title: "Accessible by default",
      description:
        "Everyone should be able to use it. So I look after keyboard access, contrast, semantics and readability from the start, following the WCAG guidelines.",
    },
  ],
  communityTitle: "Community and sharing knowledge",
  communitySummary:
    "I like learning from others in my field and helping them get further. So I organize events, teach workshops and mentor juniors.",
  community: [
    "Member of the Frontmania program committee and host of the annual conference",
    "Founder and lead of UX and frontend communities",
    "Organizer of events, meetups and hackathons at Divotion, internal and external",
    "Facilitator of client workshops and discovery sessions",
    "Teacher of workshops on Angular and Vue",
    "Organizer of Figma knowledge-sharing sessions",
    "Speaker on UX and design systems, in-house and at community events",
    "Founder and mentor of Divotion's junior traineeship",
  ],
  writingTitle: "Articles and cases",
  writing: [
    {
      title: "UX at Divotion",
      meta: "Blog",
      link: "https://www.divotion.com/blog/ux-bij-divotion",
    },
    {
      title: "How to cope with growing user expectations in an enterprise environment",
      meta: "Blog",
      link: "https://www.divotion.com/blog/how-to-cope-with-growing-user-expectations-in-an-enterprise-environment",
    },
    {
      title: "Route to the mobility of the future",
      meta: "Case",
      link: "https://www.divotion.com/cases/bmw-financial-services",
    },
    {
      title: "Platform for smart lighting",
      meta: "Case",
      link: "https://www.divotion.com/cases/philips-lighting",
    },
  ],
  footerAllRights: "All rights reserved.",
};
