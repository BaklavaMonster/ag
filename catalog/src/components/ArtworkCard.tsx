"use client";

import Image from "next/image";
import Link from "next/link";
import { Artwork } from "../lib/types";

interface ArtworkCardProps {
  artwork: Artwork;
}

export default function ArtworkCard({ artwork }: ArtworkCardProps) {
  const hasImage = artwork.images.length > 0;

  return (
    <Link href={`/artwork/${artwork.id}`} className="group block">
      <div className="aspect-square bg-neutral-50 overflow-hidden relative">
        {hasImage ? (
          <Image
            src={artwork.images[0]}
            alt={artwork.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-300">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      <div className="mt-3 space-y-1">
        <h3 className="text-sm font-normal text-neutral-800 leading-snug line-clamp-2 group-hover:text-neutral-600">
          {artwork.title}
        </h3>
        <p className="text-xs text-neutral-400 tracking-wide">
          {artwork.medium}
        </p>
        {artwork.dimensions && (
          <p className="text-xs text-neutral-300">{artwork.dimensions}</p>
        )}
        {artwork.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {artwork.tags.map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 text-[9px] tracking-wide uppercase border bg-neutral-50 text-neutral-400 border-neutral-100"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
