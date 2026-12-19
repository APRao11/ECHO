"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useSavedPlaces } from "@/context/SavedPlacesContext";

export default function VisitedButton({ placeId }) {
  const { user } = useAuth();
  const router = useRouter();
  const { toggleVisited, isPlaceVisited } = useSavedPlaces();

  const visited = isPlaceVisited(placeId);

  function handleClick() {
    // Visited stamps are stored per user, so you must log in first.
    if (!user) {
      router.push("/login");
      return;
    }

    toggleVisited(placeId);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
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