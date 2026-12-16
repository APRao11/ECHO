import EmptyState from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <main className="px-6 py-16">
      <div className="mx-auto max-w-2xl bg-white/80">
        <EmptyState
          title="Page not found"
          message="This place is not on our map yet. Try exploring the places we have."
          buttonText="Explore Places"
          buttonHref="/explore"
        />
      </div>
    </main>
  );
}