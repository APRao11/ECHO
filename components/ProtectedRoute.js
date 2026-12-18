"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Only logged-in users can see what is inside this component.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  // If Firebase has finished checking and nobody is logged in, go to /login.
  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  // While checking (or while going to /login), show a short message.
  if (loading || !user) {
    return <p className="py-20 text-center text-teal">Checking your login...</p>;
  }

  return children;
}