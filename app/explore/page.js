"use client";

import { useState } from "react";
import { places } from "@/data/places";
import PlaceCard from "@/components/PlaceCard";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";

const categories = [
  "All",
  "Heritage & History",
  "Culture & Local Life",
  "Nature & Coastal",
];

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPlaces = places.filter((place) => {
    const matchesSearch = place.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || place.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // How many places are in a category (shown on each chip)
  function countFor(category) {
    if (category === "All") return places.length;
    return places.filter((place) => place.category === category).length;
  }

  return (
<main className="min-h-screen">      <PageHeader
        title="Explore Mangaluru"
        subtitle="Discover places, stories and hidden gems of Mangaluru."
      />

      {/* Search bar + category chips */}
      <section className="mx-auto max-w-3xl px-6">
        {/* focus-within = style the bar when the input inside it is active */}
        <div className="flex h-14 items-center overflow-hidden rounded-full bg-white shadow-md ring-1 ring-sand transition focus-within:shadow-lg focus-within:ring-2 focus-within:ring-teal">
          <input
            id="search"
            type="text"
            placeholder="What are you looking for?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-full flex-1 bg-transparent px-6 text-ink outline-none placeholder:text-ink/50"
          />

          {/* Clear button: only shows when something is typed */}
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="mr-3 flex h-7 w-7 items-center justify-center rounded-full bg-sand/50 text-sm font-bold text-navy hover:bg-sand"
            >
              ×
            </button>
          )}

          {/* Green block with a slanted left edge. Clicking it puts the cursor in the input */}
          <label
            htmlFor="search"
            aria-label="Search places"
            className="flex h-full w-32 cursor-pointer items-center justify-end bg-sea pr-8 text-cream transition-colors [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)] hover:bg-teal"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </label>
        </div>

        {/* Category chips */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition ${
                  isActive
                    ? "bg-sea text-cream shadow-md"
                    : "bg-white text-navy shadow-sm ring-1 ring-sand hover:text-teal hover:ring-teal"
                }`}
              >
                {category}
                <span className={`ml-2 rounded-full px-1.5 py-0.5 ${isActive ? "bg-white/20" : "bg-cream"}`}>
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Results */}
      <section className="px-6 py-10 md:px-12">
        <p className="mb-6 text-sm text-teal">
          Showing <span className="font-bold">{filteredPlaces.length}</span> of {places.length} places
        </p>

        {filteredPlaces.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No places found"
            message="Try searching with a different name or pick another category."
          />
        )}
      </section>
    </main>
  );
}