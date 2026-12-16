"use client";

import { createContext, useContext, useEffect, useReducer } from "react";
import { places } from "@/data/places";

const SavedPlacesContext = createContext();

// The starting state: nothing saved, nothing visited yet.
// isLoaded tells us if we have finished reading localStorage.
const initialState = {
  savedIds: [],
  visitedIds: [],
  isLoaded: false,
};

// Adds the id if it is missing, removes it if it is already there.
function toggleId(list, id) {
  if (list.includes(id)) {
    return list.filter((item) => item !== id);
  }
  return [...list, id];
}

// The reducer: it gets the old state and an action,
// and returns the NEW state. It never changes the old state directly.
function placesReducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return {
        savedIds: action.savedIds,
        visitedIds: action.visitedIds,
        isLoaded: true,
      };

    case "TOGGLE_SAVED":
      return { ...state, savedIds: toggleId(state.savedIds, action.id) };

    case "TOGGLE_VISITED":
      return { ...state, visitedIds: toggleId(state.visitedIds, action.id) };

    default:
      return state;
  }
}

// Reads a list of ids from localStorage. Returns [] if nothing is there.
function readIds(key) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Could not read " + key, error);
    return [];
  }
}

export function SavedPlacesProvider({ children }) {
  const [state, dispatch] = useReducer(placesReducer, initialState);

  // 1. When the page opens in the browser, load the saved lists.
  useEffect(() => {
    dispatch({
      type: "LOAD",
      savedIds: readIds("echo-saved-ids"),
      visitedIds: readIds("echo-visited-ids"),
    });
  }, []);

  // 2. Whenever the lists change, save them again.
  useEffect(() => {
    if (state.isLoaded) {
      localStorage.setItem("echo-saved-ids", JSON.stringify(state.savedIds));
      localStorage.setItem("echo-visited-ids", JSON.stringify(state.visitedIds));
    }
  }, [state]);

  // ----- Saved places -----
  const savedPlaces = places.filter((place) => state.savedIds.includes(place.id));

  function addSavedPlace(place) {
    if (!state.savedIds.includes(place.id)) {
      dispatch({ type: "TOGGLE_SAVED", id: place.id });
    }
  }

  function removeSavedPlace(placeId) {
    if (state.savedIds.includes(placeId)) {
      dispatch({ type: "TOGGLE_SAVED", id: placeId });
    }
  }

  function isPlaceSaved(placeId) {
    return state.savedIds.includes(placeId);
  }

  // ----- Visited places (for the Passport) -----
  const visitedPlaces = places.filter((place) => state.visitedIds.includes(place.id));

  function toggleVisited(placeId) {
    dispatch({ type: "TOGGLE_VISITED", id: placeId });
  }

  function isPlaceVisited(placeId) {
    return state.visitedIds.includes(placeId);
  }

  return (
    <SavedPlacesContext.Provider
      value={{
        savedPlaces,
        addSavedPlace,
        removeSavedPlace,
        isPlaceSaved,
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