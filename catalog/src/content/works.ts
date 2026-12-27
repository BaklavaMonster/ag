import type { PublicCategory } from "../lib/types";

interface CategoryIntroduction {
  title: string;
  introduction: string;
  documentedPeriod: { earliest: number; latest: number } | null;
  sourceIds: string[];
}

export const worksHeading = "Andie Grande";
export const worksSubtitle = "1953 – 2024 \u00a0·\u00a0 Fibre art, painting, sculpture";

// Periods describe dated catalogue records, not the span of Grande’s practice.
// Source IDs refer to the estate’s AG records, including unavailable works.
export const categoryIntroductions: Record<PublicCategory, CategoryIntroduction> = {
  "Fibre Art": {
    title: "Fibre Art",
    introduction: "At the heart of Grande’s fibre art lies an exploration of our relationship with matter. Through her distinctive free-weaving technique, she brought natural and reclaimed synthetic fibres into dialogue, creating richly textured compositions that transcend their original utilitarian purpose. For Grande, artistic creation was a way of restoring our connection with the material world and recognising beauty in the ordinary.",
    documentedPeriod: { earliest: 2016, latest: 2023 },
    sourceIds: ["335", "342", "363", "364", "366"],
  },
  Painting: {
    title: "Painting",
    introduction: "Painting was an early passion for Grande. After settling in Paris in 1980, she studied drawing, painting and sculpture for three years at the city's ADAC workshops. Her surviving works include watercolours dated 1996 and oil and acrylic paintings from around 2004. The catalogue of her studio identifies the Delaunays and André Derain among her artistic influences.",documentedPeriod: { earliest: 1996, latest: 1996 },
    sourceIds: ["225", "226", "227", "228", "234", "235"],
  },
  Collage: {
    title: "Collage",
    introduction:"Grande's collages bring together different materials and textures on canvas and hessian. In works such as Remnants (2019), she incorporated discarded sacks and synthetic produce bags collected from food markets. This approach reflects her stated interest in releasing everyday materials from their original functions, allowing their individual qualities to emerge through artistic transformation.",
    documentedPeriod: null,
    sourceIds: ["285", "287", "304", "309"],
  },
  Sculpture: {
    title: "Sculpture",
    introduction: "Following her arrival in Paris in 1980, Grande studied sculpture alongside drawing and painting. Her sculptural works encompass plaster, terracotta, painted vessels and contemporary industrial materials. Kintsugi, a work made from PVC and polystyrene with gold accents, references the Japanese practice of repairing damaged objects, in which imperfections become part of an object's beauty.",
    documentedPeriod: null,
    sourceIds: ["374", "379", "380"],
  },
  "Sacred Art": {
    title: "Sacred Art",
    introduction: "Between 2007 and 2011, Grande created a series of paintings for the altar of Église Saint-Laurent in Paris, responding to the different celebrations of the liturgical year. The series formed part of a research project exploring the integration of modern visual art into Christian liturgy. The works address themes including the Nativity, Resurrection, Trinity and other sacred narratives.",
    documentedPeriod: { earliest: 2008, latest: 2011 },
    sourceIds: ["223", "384", "392", "396", "400"],
  },
};
