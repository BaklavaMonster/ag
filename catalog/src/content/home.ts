import type { PublicCategory } from "../lib/types";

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
  introductionTitle: "About the Artist",
  introduction: [
    "Born in Italy in 1953 and educated in Australia, Andie Grande settled in Paris in 1980. Her multidisciplinary practice brought together painting, sculpture and contemporary fibre art.",
    "Working with natural fibres and reclaimed synthetic materials, she explored the relationship between humanity and the material world, revealing the unexpected beauty of everyday objects through artistic transformation.",
  ],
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
  history: "View Exhibition History",
  exhibitionsTitle: "Exhibition Highlights",
  exhibitions: [
    { year: 2019, title: "Rudis Materia", venue: "Galerie Fibery", location: "Paris" },
    { year: 2020, title: "Recyclage / Surcyclage", venue: "Fondation Villa Datris", location: "L'Isle-sur-la-Sorgue, France" },
    { year: 2021, title: "Déconfinement", venue: "The Fibery Gallery", location: "Paris" },
    { year: 2023, title: "Threadwork: Women Redefining Fabric Art", venue: "Saatchi Art", location: "Online" },
  ],
  collection: "Her work Composition (2017) is documented in the Collection RAJA.",
  enquiries: {
    title: "For Galleries & Curators",
    text: "Andie Grande Estate welcomes enquiries from galleries, museums, curators and collectors regarding exhibitions, acquisitions and collaborations.",
    label: "Contact the Estate",
    name: "Matthias",
    phone: "+77777777",
    email: "Andiegrande@gmail.com",
  },
};
