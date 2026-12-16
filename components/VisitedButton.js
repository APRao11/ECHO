"use client";

import { useSavedPlaces } from "@/context/SavedPlacesContext";

export default function VisitedButton({ placeId }) {
  const { toggleVisited, isPlaceVisited } = useSavedPlaces();

  const visited = isPlaceVisited(placeId);

  return (
    <button
      type="button"
      onClick={() => toggleVisited(placeId)}
      aria-pressed={visited}
      className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${
        visited
          ? "border-teal bg-teal text-white hover:bg-sea"
          : "border-sand bg-white text-navy hover:bg-sand"
      }`}
    >
      {visited ? "✓ Visited" : "Mark as visited"}
    </button>
  );
}