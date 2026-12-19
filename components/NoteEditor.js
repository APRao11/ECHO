"use client";

import { useState } from "react";
import { useSavedPlaces } from "@/context/SavedPlacesContext";

// A small box under each saved place where you can write your own note.
export default function NoteEditor({ placeId }) {
  const { getNote, updateNote } = useSavedPlaces();

  // The text in the box starts as the note stored in Firebase.
  const [text, setText] = useState(getNote(placeId));
  const [message, setMessage] = useState("");

  async function handleSave() {
    setMessage("Saving...");
    const ok = await updateNote(placeId, text.trim());
    setMessage(ok ? "Note saved" : "Could not save. Try again.");
  }

  return (
    <div className="mt-3 rounded-xl bg-white p-4 shadow-sm">
      <label
        htmlFor={`note-${placeId}`}
        className="text-[11px] font-bold uppercase tracking-[2px] text-terracotta"
      >
        My note
      </label>

      <textarea
        id={`note-${placeId}`}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setMessage("");
        }}
        rows={2}
        maxLength={200}
        placeholder="e.g. Go at sunset with friends"
        className="mt-2 w-full rounded-md border border-sand p-2 text-sm focus:border-teal focus:outline-none"
      />

      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-teal">{message}</span>
        <button
          type="button"
          onClick={handleSave}
          className="rounded-md bg-sea px-4 py-1.5 text-sm font-semibold text-cream hover:bg-teal"
        >
          Save note
        </button>
      </div>
    </div>
  );
}