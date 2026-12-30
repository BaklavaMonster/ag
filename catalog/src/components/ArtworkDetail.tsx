"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Artwork } from "../lib/types";
import ShareButton from "./ShareButton";
import Lightbox from "./Lightbox";

interface ArtworkDetailProps {
  artwork: Artwork;
  enquiryHref: string;
}

export default function ArtworkDetail({ artwork, enquiryHref }: ArtworkDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const lightboxId = useId();
  const hasImages = artwork.images.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Back link */}
      <Link
        href="/works"
        className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-neutral-400 hover:text-neutral-700 mb-8"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Works
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Image area - takes 2 columns */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main image */}
          <div className="aspect-[4/3] bg-neutral-50 relative overflow-hidden">
            {hasImages ? (
              <button
                type="button"
                popoverTarget={lightboxId}
                aria-label="View large image"
                className="absolute inset-0 w-full h-full cursor-zoom-in"
              >
                <Image
                  src={artwork.images[selectedImage]}
                  alt={artwork.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain"
                  priority
                />
              </button>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-300">
                <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={0.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Thumbnail strip */}
          {artwork.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {artwork.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setSelectedImage(i)}
                  className={`
                    relative w-20 h-20 flex-shrink-0 overflow-hidden border-2 transition-all
                    ${i === selectedImage ? "border-neutral-900" : "border-transparent hover:border-neutral-300"}
                  `}
                >
                  <Image
                    src={img}
                    alt={`${artwork.title} view ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Metadata sidebar */}
        <div className="space-y-8">
          <div>
            <p className="text-xs tracking-widest uppercase text-neutral-400 mb-2">
              {artwork.category}
            </p>
            <h1 className="text-2xl font-light text-neutral-800 leading-snug">
              {artwork.title}
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              Andie Grande (1953–2024)
            </p>
          </div>

          <div className="space-y-4 border-t border-neutral-100 pt-6">
            {artwork.medium && (
              <div>
                <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-1">
                  Medium
                </p>
                <p className="text-sm text-neutral-700">{artwork.medium}</p>
              </div>
            )}

            {artwork.dimensions && (
              <div>
                <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-1">
                  Dimensions
                </p>
                <p className="text-sm text-neutral-700">{artwork.dimensions}</p>
              </div>
            )}

            {artwork.year && (
              <div>
                <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-1">
                  Year
                </p>
                <p className="text-sm text-neutral-700">{artwork.year}</p>
              </div>
            )}

            <div>
              <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-1">
                Catalog ID
              </p>
              <p className="text-sm text-neutral-700">AG-{artwork.id}</p>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-1">
                Location
              </p>
              <p className="text-sm text-neutral-700">{artwork.location}</p>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-1">
                Availability
              </p>
              <p className={`text-sm font-medium ${artwork.availability ? "text-green-700" : "text-neutral-400"}`}>
                {artwork.availability ? "Available" : "Not available"}
              </p>
              <a
                href={enquiryHref}
                className="mt-3 inline-block text-sm text-neutral-800 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
              >
                Enquire about this work <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {artwork.description && (
            <div className="border-t border-neutral-100 pt-6">
              <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-2">
                Description
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {artwork.description}
              </p>
            </div>
          )}

          {artwork.tags.length > 0 && (
            <div className="border-t border-neutral-100 pt-6">
              <p className="text-[10px] tracking-widest uppercase text-neutral-400 mb-2">
                Tags
              </p>
              <div className="flex flex-wrap gap-1.5">
                {artwork.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[10px] tracking-wide uppercase bg-neutral-50 text-neutral-500 border border-neutral-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Share */}
          <div className="border-t border-neutral-100 pt-6">
            <ShareButton artwork={artwork} />
          </div>
        </div>
      </div>

      {hasImages && (
        <Lightbox
          id={lightboxId}
          images={artwork.largeImages}
          index={selectedImage}
          alt={artwork.title}
          onIndexChange={setSelectedImage}
        />
      )}
    </div>
  );
}
