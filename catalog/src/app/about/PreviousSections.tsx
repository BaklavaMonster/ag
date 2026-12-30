"use client";

import { useEffect } from "react";

// URL fragments never reach the server. Preserve bookmarks from the combined page.
const destinations = [
  { id: "exhibitions", href: "/exhibitions", label: "Exhibitions" },
  { id: "commissions", href: "/exhibitions#public-commissions-projects", label: "Exhibitions" },
  { id: "education", href: "#biography", label: "The Artist" },
  { id: "publications", href: "/press", label: "Press" },
  { id: "film", href: "/press", label: "Press" },
];

export default function PreviousSections() {
  useEffect(() => {
    function followBookmark() {
      const target = destinations.find(({ id }) => location.hash === `#${id}`);
      if (target) location.replace(target.href);
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, []);

  // Without JavaScript, show the destination link only for a previous fragment.
  return destinations.map(({ id, href, label }) => (
    <a key={id} id={id} href={href} className="hidden target:block mx-auto max-w-5xl px-6 pt-6 underline scroll-mt-32">
      {label}
    </a>
  ));
}
