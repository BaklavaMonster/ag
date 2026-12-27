import type { PublicCategory } from "../lib/types";

const auctionCatalogue =
  "https://www.gazette-drouot.com/ventes-aux-encheres/156873-vente-max-agostini--2f-atelier-andie-grande--3a-art-contemporain";

export const home = {
  artist: "Andie Grande",
  lifespan: "1953–2024",
  tagline: "Exploring the beauty and transformation of matter through fibre art, painting and sculpture.",
  heroId: "363",
  portrait: {
    src: "/images/andie-grande.jpg",
    alt: "Andie Grande working behind a grid of coloured fibres",
    credit: "Photograph by Laure Laisné",
  },
  introduction: [
    "Born in Italy in 1953 and educated in Australia, Andie Grande settled in Paris in 1980. Her multidisciplinary practice brought together painting, sculpture and contemporary fibre art.",
    "Working with natural fibres and reclaimed synthetic materials, she explored the relationship between humanity and the material world, revealing the unexpected beauty of everyday objects through artistic transformation.",
    "Grande's work has been exhibited internationally, including at the Fondation Villa Datris in France, Galerie Fibery in Paris, and Saatchi Art online. Her pieces are held in private collections and the Collection RAJA.",
    "Andie Grande passed away in 2024, leaving behind a legacy of innovative and thought-provoking art that continues to inspire audiences worldwide.",
  ],
  quote: {
    text: "My inspiration stems from the desire to rescue these materials from oblivion, from the narrow, purely useful viewpoint.",
    attribution: "— Andie Grande",
  },
  discover: "Discover the Artist",
  exploreTitle: "Explore the Work",
  categoryArtworkIds: {
    "Fibre Art": "329",
    Painting: "228",
    Collage: "304",
    Sculpture: "380",
    "Sacred Art": "416",
  } satisfies Record<PublicCategory, string>,
  viewAll: "View All Works",
  exhibitionsTitle: "Selected Exhibitions & Collections",
  exhibitions: [
    {
      year: "2023",
      title: "Threadwork: Women Redefining Fabric Art",
      venue: "Saatchi Art",
      location: "International online group exhibition",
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
    {
      year: "2000",
      title: "Solo Exhibition",
      venue: "Victorian Artists Society",
      location: "Melbourne, Australia",
      sourceUrl: auctionCatalogue,
    },
  ],
  history: {
    label: "View Full Exhibition History",
    href: "/about#exhibitions",
  },
  collectionsTitle: "Collections",
  collections: [
    {
      name: "Collection RAJA – Art Contemporain",
      artwork: "Composition",
      creationYear: 2017,
      sourceUrl: "https://www.collection-raja-art.com/en/artistes/andie-grande-2/",
    },
  ],
  enquiries: {
    title: "For Galleries & Curators",
    text: "Andie Grande Estate welcomes enquiries from galleries, museums, curators and collectors regarding exhibitions, acquisitions and collaborations.",
    label: "Contact the Estate",
    name: "Matthias",
    phone: "+77777777",
    email: "Andiegrande@gmail.com",
  },
};
