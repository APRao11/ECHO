import ProtectedRoute from "@/components/ProtectedRoute";

// This layout wraps app/saved/page.js, so only logged-in users can open it.
export default function SavedLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}