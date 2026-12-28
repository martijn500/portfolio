import type { I18nDictionary } from "./types";

export const nl: I18nDictionary = {
  seo: {
    title: "Martijn van der Wijst: ontwerper en bouwer van apps en design systems",
    description:
      "Tech Lead UX bij Divotion, met design systems voor klanten als BMW Group. Maakt daarnaast eigen apps en games bij Studio Apekooi, zoals Blunderbeest.",
    locale: "nl_NL",
  },
  profile: {
    name: "Martijn van der Wijst",
    role: "Tech Lead UX en frontend-architect",
  },
  profileLife: {
    role: "Gelukkige vader van twee, futsaller en chronische hobbywisselaar",
    summary:
      "Buiten werk ben ik het liefst bij mijn gezin, of speel ik een potje futsal met vrienden, waarbij de derde helft net zo belangrijk is als de eerste twee. Ook heb ik altijd wel een tijdelijke hobby, zoals sterrenkijken, zuurdesembrood bakken of piano leren spelen. \
Koken, snowboarden, festivals en filmavonden zijn blijvers. En ik zoek alles tot op de bodem uit, of het nu gaat om een vakantie of een nieuwe waterkoker.",
  },
  header: {
    mainNavigation: "Hoofdnavigatie",
    skipToMain: "Spring naar hoofdinhoud",
    skipToNav: "Spring naar navigatie",
    close: "Sluiten",
    currentPage: " (huidige pagina)",
    menu: {
      label: "Menu",
      aria: "Menu openen",
    },
    navigation: {
      label: "Navigatie",
    },
    languageToggle: {
      label: "Taal",
    },
  },
  hero: {
    headline: ["Ontwerper", "& bouwer"],
    intro:
      "Bij Divotion werk ik als Tech Lead UX aan design systems voor klanten als BMW Group. Daarnaast bedenk, ontwerp en bouw ik mijn eigen apps en games bij Studio Apekooi.",
    ctaDivotion: "Divotion",
    aboutLifeTitle: "Vrije tijd",
    flatAlt: "Martijn als platte bouwplaat: hoofd, trui en armen met vouwlijnen en plakrandjes",
    builtAlt:
      "Dezelfde Martijn, nu in elkaar gezet van karton, naast een halfopen kartonnen telefoon met een aapje erop",
    lifePortraitAlt:
      "Papieren Martijn en zijn twee kinderen balanceren op een gymbank, met een aapje aan een turnring",
    workLinks: [
      { title: "Bekijk mijn werk", url: "#featured" },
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
    philosophyTitle: "Aanpak",
    philosophyHeading: ["Orde in", "complexiteit"],
    philosophyText:
      "Een digitaal product moet voor iedereen vanzelf spreken. En onder de motorkap moet het stevig genoeg zijn om mee te groeien.",
  },
  studio: {
    navLabel: "Eigen werk",
    title: "Studio Apekooi",
    intro: "Mijn eigen studio voor apps en games. De vloer niet raken, verder mag alles.",
    story:
      "Apekooien deed je op school, als de gymzaal vol touwen en ringen hing en niemand de vloer mocht raken. In de studio maak ik apps en spelletjes met dezelfde regels.",
    visit: "Bekijk Studio Apekooi",
    url: "https://studioapekooi.com",
    game: {
      title: "Blunderbeest",
      lead: "Het lompe partyspel waarin jouw twee kaarten tot leven komen. Ze worden hardop voorgelezen en een van je vrienden is de klos.",
      scene: {
        src: "/blunderbeest-2-nl.webp",
        alt: "Spelscène: een passagier in het vliegtuig naast een peuter achter een drumstel",
      },
      visit: "Bekijk Blunderbeest",
      url: "https://blunderbeest.app",
      status: "Binnenkort in de App Store en Google Play",
    },
  },
  goodbye: {
    title: "Tot kijk",
    alt: "De kartonnen Martijn zwaait naar je, met een zwaaiend aapje op de schouder",
  },
  openInNewTab: "opent in nieuw tabblad",
  workTitle: "Klantwerk",
  workIntro: {
    before: "Dit werk doe ik bij",
    link: "Divotion",
    after: ", een verzameling vakidioten.",
  },
  caseDetails: "Mijn aandeel en het resultaat",
  roleLabel: "Mijn rol",
  contributionsLabel: "Mijn bijdrage",
  resultLabel: "Resultaat",
  cases: [
    {
      id: "bmwgroup",
      title: "Opschalen met design tokens",
      startDate: "2022",
      endDate: "2025",
      images: [
        {
          src: "/bmwgroup-1.png",
          alt: "Storybook-documentatie van de componentbibliotheek, met design tokens en componenten",
        },
        {
          src: "/bmwgroup-2.png",
          alt: "Figma-prototype gemaakt met het design system",
        },
        {
          src: "/bmwgroup-3.png",
          alt: "Overzicht van de tokenarchitectuur, met tokens voor kleur, typografie en witruimte",
        },
      ],
      client: "BMW Group",
      summary:
        "Met tokens maakte ik het design system geschikt voor meerdere merken. Teams werken sneller en hun apps blijven op elkaar lijken.",
      role: "Als Tech Lead UX was ik verantwoordelijk voor de UX-roadmap. Ik voerde toegankelijkheidsstandaarden in, bouwde het design system uit, coachte teams en bracht design in bij de productvisie.",
      bullets: [
        "Tokenarchitectuur voor kleur, typografie, witruimte, maten en thema's",
        "Figma en Storybook gesynchroniseerd en automatisch gepubliceerd via CI/CD",
        "Governance en wijzigingsbeheer voor meer dan 15 apps",
        "Herbruikbare componenten met duidelijke varianten en statussen",
      ],
      outcomes: [
        "Sneller opleveren door hergebruik van componenten en tokens",
        "Blijvende afstemming tussen UX, business en development",
        "Minder inconsistenties in meer dan 15 apps",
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
          alt: "Overzicht van componenten en typografische richtlijnen",
        },
      ],
      summary:
        "Alphabet stapte over op een nieuwe huisstijl. Ik bracht één lijn in typografie, kleur en componenten en maakte toegankelijkheid een vast onderdeel van het design system.",
      outcomes: [
        "Dezelfde ontwerpprincipes in meer dan 15 apps",
        "Ontworpen volgens WCAG 2.1 AA",
        "Nieuwe functies sneller live door herbruikbare patronen",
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
          alt: "Dashboard met de energiebesparing van slimme verlichting",
        },
      ],
      summary:
        "Ik gaf vorm aan de UX-architectuur en de herbruikbare componenten van Interact, het platform voor slimme verlichting. In de design-taskforce richtte ik me op interactieontwerp en gebruikerstests.",
      outcomes: [
        "Herbruikbare UI-componenten voor meerdere applicaties",
        "Schaalbare ontwerp- en interactiepatronen",
        "Gebruikersinzichten en UX-richtlijnen vertaald naar techniek",
      ],
    },
    {
      id: "ing",
      client: "ING",
      title: "ING Mobile Services Portal",
      startDate: "2013",
      endDate: "2015",
      images: [
        {
          src: "/ing.png",
          alt: "Voorbeelden van de tabletportal",
        },
      ],
      summary:
        "Een tabletportal waarmee medewerkers klanten op locatie helpen. Op een klein touchscreen moest alles snel en overzichtelijk werken, binnen de strenge regels van een bank.",
      outcomes: [
        "Rekening openen op locatie, zonder desktop",
        "Gebruiksvriendelijk op grote en kleine schermen",
        "Medewerkers werken sneller en met meer vertrouwen",
      ],
    },
  ],
  principles: [
    {
      title: "Helderheid boven slimheid",
      description: "Gewone taal en vaste patronen, zodat je nergens over na hoeft te denken.",
    },
    {
      title: "Systeem boven pagina's",
      description:
        "Ik denk in tokens, componenten en duidelijke afspraken. Dan blijft het kloppen als het groeit.",
    },
    {
      title: "Standaard toegankelijk",
      description:
        "Iedereen moet ermee kunnen werken. Daarom let ik vanaf het begin op toetsenbordbediening, contrast, semantiek en leesbaarheid, volgens de WCAG-richtlijnen.",
    },
  ],
  communityTitle: "Community en kennis delen",
  communitySummary:
    "Ik leer graag van vakgenoten en help anderen graag verder. Daarom organiseer ik events, geef ik workshops en begeleid ik junioren.",
  community: [
    "Lid van de programmacommissie van Frontmania en presentator van de jaarlijkse conferentie",
    "Oprichter en trekker van UX- en frontend-community's",
    "Organisator van events, meetups en hackathons bij Divotion, intern en extern",
    "Begeleider van klantworkshops en discovery-sessies",
    "Docent van workshops over Angular en Vue",
    "Organisator van kennissessies over Figma",
    "Spreker over UX en design systems, intern en op community-events",
    "Oprichter en mentor van het juniorentraineeship van Divotion",
  ],
  writingTitle: "Artikelen en cases",
  writing: [
    {
      title: "UX bij Divotion",
      meta: "Blog",
      link: "https://www.divotion.com/blog/ux-bij-divotion",
    },
    {
      title: "Omgaan met groeiende gebruikersverwachtingen in enterprise-omgevingen",
      meta: "Blog",
      link: "https://www.divotion.com/blog/how-to-cope-with-growing-user-expectations-in-an-enterprise-environment",
    },
    {
      title: "Route naar de mobiliteit van de toekomst",
      meta: "Case",
      link: "https://www.divotion.com/cases/bmw-financial-services",
    },
    {
      title: "Platform voor slimme verlichting",
      meta: "Case",
      link: "https://www.divotion.com/cases/philips-lighting",
    },
  ],
  footerAllRights: "Alle rechten voorbehouden.",
};
