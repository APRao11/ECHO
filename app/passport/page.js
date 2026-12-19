"use client";

import Link from "next/link";
import { places } from "@/data/places";
import { useSavedPlaces } from "@/context/SavedPlacesContext";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";

// Each badge is earned by visiting every place in one category.
const badges = [
  { name: "Heritage Hunter", category: "Heritage & History" },
  { name: "Coastal Wanderer", category: "Nature & Coastal" },
  { name: "Local Explorer", category: "Culture & Local Life" },
];

export default function PassportPage() {
  const { visitedPlaces, isPlaceVisited, totalPlaces, isLoaded } = useSavedPlaces();

  // Wait until Firebase has sent this user's stamps.
  if (!isLoaded) {
    return <p className="py-20 text-center text-teal">Loading your passport...</p>;
  }

  const visitedCount = visitedPlaces.length;
  const percent = Math.round((visitedCount / totalPlaces) * 100);

  return (
    <main className="px-6 pb-16">
      <div className="mx-auto max-w-5xl">
        <PageHeader
          title="Coastal Passport"
          subtitle="Mark places as visited to collect stamps and earn badges."
        />

        {/* Progress bar */}
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-bold text-navy">
              {visitedCount} of {totalPlaces} places visited
            </p>
            <p className="text-sm text-teal">{percent}%</p>
          </div>

          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-sand/40">
            <div
              className="h-full rounded-full bg-teal transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>

          {visitedCount === 0 && (
            <div className="mt-5">
              <p className="text-sm">
                No stamps yet. Open a place and press &quot;Mark as visited&quot;.
              </p>
              <Button href="/explore" variant="secondary" className="mt-4">
                Explore Places
              </Button>
            </div>
          )}
        </section>

        {/* Badges */}
        <h2 className="mt-10 text-xl font-bold text-navy">Badges</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {badges.map((badge) => {
            const inCategory = places.filter((p) => p.category === badge.category);
            const done = inCategory.filter((p) => isPlaceVisited(p.id)).length;
            const earned = done === inCategory.length;

            return (
              <div
                key={badge.name}
                className={`rounded-xl border-2 bg-white p-5 text-center ${
                  earned ? "border-terracotta" : "border-dashed border-sand"
                }`}
              >
                <p className={`font-serif font-bold ${earned ? "text-terracotta" : "text-ink/50"}`}>
                  {badge.name}
                </p>
                <p className="mt-1 text-xs text-teal">{badge.category}</p>
                <p className="mt-2 text-sm">
                  {earned ? "Earned!" : `${done} of ${inCategory.length} visited`}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stamps: one for every place */}
        <h2 className="mt-10 text-xl font-bold text-navy">Stamps</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {places.map((place) => {
            const visited = isPlaceVisited(place.id);

            return (
              <Link
                key={place.id}
                href={`/places/${place.id}`}
                className={`flex aspect-square flex-col items-center justify-center rounded-full border-2 bg-white p-4 text-center transition-colors ${
                  visited
                    ? "border-terracotta text-terracotta"
                    : "border-dashed border-sand text-ink/40 hover:text-navy"
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-[2px]">
                  {visited ? "Visited" : "Not yet"}
                </span>
                <span className="mt-1 font-serif text-sm font-bold">{place.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}