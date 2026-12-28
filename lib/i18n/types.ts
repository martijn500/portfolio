export type CaseStudy = {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  images: { src: string; alt: string }[];
  client: string;
  summary: string;
  role?: string;
  bullets?: string[];
  outcomes: string[];
};

export type I18nDictionary = {
  seo: {
    title: string;
    description: string;
    locale: string;
  };
  profile: {
    name: string;
    role: string;
  };
  profileLife: {
    role: string;
    summary: string;
  };
  header: {
    mainNavigation: string;
    skipToMain: string;
    skipToNav: string;
    close: string;
    currentPage: string;
    menu: {
      label: string;
      aria: string;
    };
    navigation: {
      label: string;
    };
    languageToggle: {
      label: string;
    };
  };
  hero: {
    headline: string[];
    intro: string;
    ctaDivotion: string;
    aboutLifeTitle: string;
    workLinks: { title: string; url: string }[];
    flatAlt: string;
    builtAlt: string;
    lifeLinks: { title: string; url: string }[];
    lifePortraitAlt: string;
    philosophyTitle: string;
    philosophyHeading: string[];
    philosophyText: string;
  };
  studio: {
    navLabel: string;
    title: string;
    intro: string;
    story: string;
    visit: string;
    url: string;
    game: {
      title: string;
      lead: string;
      scene: { src: string; alt: string };
      visit: string;
      url: string;
      status: string;
    };
  };
  goodbye: { title: string; alt: string };
  openInNewTab: string;
  workTitle: string;
  workIntro: { before: string; link: string; after: string };
  caseDetails: string;
  roleLabel: string;
  contributionsLabel: string;
  resultLabel: string;
  cases: CaseStudy[];
  principles: {
    title: string;
    description: string;
  }[];
  communityTitle: string;
  communitySummary: string;
  community: string[];
  writingTitle: string;
  writing: {
    title: string;
    meta: string;
    link: string;
  }[];
  footerAllRights: string;
};

export type LangKey = "en" | "nl";
