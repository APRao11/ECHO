"use client";

import { useState } from "react";
import Image from "next/image";
import PlaceDetailsModal from "./PlaceDetailsModal";
import SaveButton from "./SaveButton";
import Badge from "./ui/Badge";

export default function PlaceCard({ place }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="group relative h-[26rem] overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
        {/* 1. Photo fills the whole card */}
        <Image
          src={place.image}
          alt={place.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* 2. Invisible button over the whole card: click anywhere to open */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Read the story of ${place.name}`}
          className="absolute inset-0 z-10"
        />

        {/* 3. Category badge, top left */}
        <div className="pointer-events-none absolute left-4 top-4 z-20">
          <Badge>{place.category}</Badge>
        </div>

        {/* 4. Frosted glass panel at the bottom */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 rounded-xl border border-white/20 bg-navy/50 p-4 text-white backdrop-blur-md">
          <p className="text-[11px] uppercase tracking-[2px] text-sand">
            {place.location}
          </p>

          <h2 className="mt-1 text-xl font-bold">{place.name}</h2>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/85">
            {place.description}
          </p>

          <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3">
            <span className="text-sm font-bold text-sand transition-colors group-hover:text-white">
              Read the story →
            </span>

            {/* Save button must stay clickable */}
            <div className="pointer-events-auto">
              <SaveButton place={place} />
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <PlaceDetailsModal place={place} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}