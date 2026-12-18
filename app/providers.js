"use client";

import { AuthProvider } from "@/context/AuthContext";
import { SavedPlacesProvider } from "@/context/SavedPlacesContext";

// AuthProvider is on the OUTSIDE, so SavedPlacesProvider 
// can use useAuth() to know which user's data to load.
export default function Providers({ children }) {
  return (
    <AuthProvider>
      <SavedPlacesProvider>{children}</SavedPlacesProvider>
    </AuthProvider>
  );
}