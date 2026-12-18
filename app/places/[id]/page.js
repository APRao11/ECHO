import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { places } from "@/data/places";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SaveButton from "@/components/SaveButton";
import VisitedButton from "@/components/VisitedButton";
import PlaceWiki from "@/components/PlaceWiki";

// Tells Next.js all the place ids, so it can build these pages in advance.
export function generateStaticParams() {
  return places.map((place) => ({ id: String(place.id) }));
}

// The page itself: the parts that are the same for every place.
// The place details are wrapped in <Suspense>, because they need the URL.
export default function PlacePage({ params }) {
  return (
    <main className="px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Button href="/explore" variant="outline">
          ← Back to Explore
        </Button>

        <Suspense fallback={<p className="mt-6 text-teal">Loading place...</p>}>
          <PlaceDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}

// The details of ONE place. This is where we read the id from the URL.
async function PlaceDetails({ params }) {
  // The id comes from the URL as text, for example "3".
  const { id } = await params;
  const place = places.find((item) => String(item.id) === id);

  // Wrong id, like /places/99: show our 404 page.
  if (!place) {
    notFound();
  }

  // Google Maps link that works inside an <iframe>, no API key needed.
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    place.name + ", " + place.location
  )}&output=embed`;

  const facts = [
    { label: "Timings", value: place.timings },
    { label: "Best time to visit", value: place.bestTime },
    { label: "How to reach", value: place.howToReach },
  ];

  return (
    <>
      {/* Big photo */}
      <div className="relative mt-6 h-64 overflow-hidden rounded-2xl shadow-lg md:h-96">
        <Image
          src={place.image}
          alt={place.name}
          fill
          priority
          sizes="(min-width: 896px) 896px, 100vw"
          className="object-cover"
        />
      </div>

      {/* Name, category and buttons */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge>{place.category}</Badge>
          <h1 className="mt-3 text-3xl font-bold text-navy md:text-4xl">
            {place.name}
          </h1>
          <p className="mt-1 text-[11px] uppercase tracking-[2px] text-teal">
            {place.location}
          </p>
        </div>

        <div className="flex gap-3">
          <SaveButton place={place} />
          <VisitedButton placeId={place.id} />
        </div>
      </div>

      {/* Story */}
      <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-navy">The Story</h2>
        <p className="mt-3 leading-relaxed">{place.story}</p>
      </section>

      {/* Plan your visit: 1 column on phones, 3 on laptops */}
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label} className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-terracotta">
              {fact.label}
            </p>
            <p className="mt-2 text-sm">{fact.value}</p>
          </div>
        ))}
      </section>

      {/* Did you know? */}
      <section className="mt-6 rounded-xl border-l-4 border-sand bg-white p-5 shadow-sm">
        <p className="font-serif font-bold text-navy">Did you know?</p>
        <p className="mt-2 text-sm">{place.didYouKnow}</p>
      </section>

      {/* Wikipedia summary (Public REST API) */}
      <PlaceWiki key={place.id} title={place.wikiTitle || place.name} />

      {/* Map */}
      <section className="mt-8">
        <h2 className="text-xl font-bold text-navy">On the map</h2>
        <iframe
          src={mapUrl}
          title={`Map of ${place.name}`}
          loading="lazy"
          className="mt-3 h-72 w-full rounded-xl border-0 shadow-sm md:h-96"
        />
      </section>
    </>
  );
}