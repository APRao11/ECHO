"use client";

import { createContext, useContext, useEffect, useReducer } from "react";
import { ref, onValue, set, update, remove } from "firebase/database";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { places } from "@/data/places";

const SavedPlacesContext = createContext();

// The starting state: nothing saved, nothing visited yet.
// saved   = { placeId: { note, savedAt } }
// visited = { placeId: true }
// isLoaded tells us if Firebase has sent the data yet.
const initialState = {
  saved: {},
  visited: {},
  isLoaded: false,
};

// The reducer: it gets the old state and an action,
// and returns the NEW state. It never changes the old state directly.
function placesReducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return {
        saved: action.saved,
        visited: action.visited,
        isLoaded: true,
      };

    case "CLEAR":
      return { saved: {}, visited: {}, isLoaded: true };

    default:
      return state;
  }
}

export function SavedPlacesProvider({ children }) {
  const [state, dispatch] = useReducer(placesReducer, initialState);
  const { user } = useAuth();

  // READ: listen to users/<uid> in the Realtime Database.
  // onValue runs once now, and again every time the data changes,
  // so the page always shows the latest data.
  useEffect(() => {
    // Logged out: show nothing.
    if (!user) {
      dispatch({ type: "CLEAR" });
      return;
    }

    const userRef = ref(db, `users/${user.uid}`);

    const stopListening = onValue(
      userRef,
      (snapshot) => {
        const data = snapshot.val() || {};
        dispatch({
          type: "LOAD",
          saved: data.saved || {},
          visited: data.visited || {},
        });
      },
      (error) => {
        console.error("Could not read your data", error);
        dispatch({ type: "CLEAR" });
      }
    );

    // When the user changes (logout) or the page closes, stop listening.
    return stopListening;
  }, [user]);

  // Short helper: the path of one place inside this user's data.
  function placeRef(folder, placeId) {
    return ref(db, `users/${user.uid}/${folder}/${placeId}`);
  }

  // ----- Saved places -----
  // Note: Firebase may give back a list instead of an object when the
  // keys are numbers (1, 2, 3). state.saved[place.id] works for both.
  const savedPlaces = places.filter((place) => state.saved[place.id]);

  function isPlaceSaved(placeId) {
    return Boolean(state.saved[placeId]);
  }

  function getNote(placeId) {
    return state.saved[placeId]?.note || "";
  }

  // CREATE: save a place with an empty note.
  async function addSavedPlace(place) {
    if (!user) return;
    try {
      await set(placeRef("saved", place.id), { note: "", savedAt: Date.now() });
    } catch (error) {
      console.error("Could not save place", error);
    }
  }

  // DELETE: remove a saved place (its note is removed too).
  async function removeSavedPlace(placeId) {
    if (!user) return;
    try {
      await remove(placeRef("saved", placeId));
    } catch (error) {
      console.error("Could not remove place", error);
    }
  }

  // UPDATE: change only the note, keep savedAt as it is.
  // Returns true if it worked, so NoteEditor can show "Saved".
  async function updateNote(placeId, note) {
    if (!user) return false;
    try {
      await update(placeRef("saved", placeId), { note });
      return true;
    } catch (error) {
      console.error("Could not update note", error);
      return false;
    }
  }

  // ----- Visited places (for the Passport) -----
  const visitedPlaces = places.filter((place) => state.visited[place.id]);

  function isPlaceVisited(placeId) {
    return Boolean(state.visited[placeId]);
  }

  // CREATE (mark visited) or DELETE (unmark).
  async function toggleVisited(placeId) {
    if (!user) return;
    try {
      if (isPlaceVisited(placeId)) {
        await remove(placeRef("visited", placeId));
      } else {
        await set(placeRef("visited", placeId), true);
      }
    } catch (error) {
      console.error("Could not update visited", error);
    }
  }

  return (
    <SavedPlacesContext.Provider
      value={{
        isLoaded: state.isLoaded,
        savedPlaces,
        addSavedPlace,
        removeSavedPlace,
        isPlaceSaved,
        getNote,
        updateNote,
        visitedPlaces,
        toggleVisited,
        isPlaceVisited,
        totalPlaces: places.length,
      }}
    >
      {children}
    </SavedPlacesContext.Provider>
  );
}

export function useSavedPlaces() {
  const context = useContext(SavedPlacesContext);

  if (!context) {
    throw new Error("useSavedPlaces must be used inside SavedPlacesProvider");
  }

  return context;
}