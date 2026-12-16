import { places } from "@/data/places";
import PlaceCard from "@/components/PlaceCard";
import Button from "@/components/ui/Button";

export default function Home() {
  const featuredPlaces = places.slice(0, 4);

  return (
<main className="min-h-screen">      {/* Hero */}
      <section className="relative overflow-hidden bg-navy px-6 pb-64 pt-20 text-center text-cream">
        {/* Coastal picture as a background layer at the bottom */}
        <div className="absolute inset-x-0 bottom-0 h-80 bg-[url('/images/hero-coast.svg')] bg-cover bg-bottom xl:h-[22rem]" />

        {/* Text sits above the picture (z-10) */}
        <div className="relative z-10">
          <h1 className="text-4xl font-bold md:text-6xl">Discover Mangaluru</h1>

          <p className="mt-5 font-serif text-2xl tracking-wide md:text-3xl">
            Every place has a story.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 tracking-wide text-cream/90 md:text-lg">
            Explore the history, culture and coastal beauty of Mangaluru.
            Discover places beyond the usual tourist checklist.
          </p>

          <Button href="/explore" className="mt-8">
            Explore Places
          </Button>
        </div>
      </section>

      {/* Featured places */}
      <section className="px-6 py-14 md:px-12">
        <h2 className="text-center text-3xl font-semibold text-navy">
          Discover Local Stories
        </h2>

        <p className="mt-3 text-center text-ink">
          Start exploring some of Mangaluru&apos;s interesting places.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/explore" variant="outline">
            View all places →
          </Button>
        </div>
      </section>
    </main>
  );
}