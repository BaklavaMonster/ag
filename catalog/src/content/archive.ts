export const highlightsLabel = "Highlights";

export const press = {
  fullList: "Full list",
  featuredSources: [
    "Interior Design",
    "ArteMorbida Textile Arts Magazine",
    "The Fibery Gallery",
    "Artsy Shark",
  ],
};

export const exhibitions = {
  fullHistory: "Full history",
  projectsTitle: "Selected Projects",
  projects: [
    { id: "5-forget-me-not", preview: 0 },
    { id: "anatomy-of-a-bottle", preview: 1 },
    { id: "the-liturgy", preview: 0 },
  ],
} as const;

export const auctionCatalogue =
  "https://www.gazette-drouot.com/ventes-aux-encheres/156873-vente-max-agostini--2f-atelier-andie-grande--3a-art-contemporain";

// Shared by Home and the short exhibition history.
export const exhibitionHighlights = [
  {
    year: "2023",
    title: "Threadwork: Women Redefining Fabric Art",
    venue: "Saatchi Art",
    location: "International online group exhibition",
    shortLocation: "online",
    sourceUrl: "https://interiordesign.net/designwire/threadwork-women-fiber-artists-saatchi-art-exhibition-design/",
  },
  {
    year: "2021",
    title: "Déconfilement",
    venue: "The Fibery Gallery",
    location: "Paris, France",
    sourceUrl: auctionCatalogue,
  },
  {
    year: "2020",
    title: "Recyclage / Surcyclage",
    venue: "Fondation Villa Datris",
    location: "L’Isle-sur-la-Sorgue, France",
    sourceUrl: "https://avignon-arts-contemporains.com/recyclage-surcyclage/",
  },
  {
    year: "2019",
    title: "Rudis Materia",
    venue: "The Fibery Gallery",
    location: "Paris, France",
    sourceUrl: "https://textile-art-revue.fr/index.php/expositions/archives-expositions/expositions-ayant-eues-lieu-en-2019/10-fini/1359-rudis-materia.html",
  },
];

// Digital archive links supplied in the estate's about.md.
export const archiveLinks = [
  { label: "Instagram Archive", href: "https://www.instagram.com/andie.grande/" },
];

export const documents = [
  { label: "Download Portfolio", href: "/documents/andie-grande-portfolio.pdf" },
  { label: "Artist CV", href: "/documents/andie-grande-cv.pdf" },
];
