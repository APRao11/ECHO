import ProtectedRoute from "@/components/ProtectedRoute";

// This layout wraps app/passport/page.js, so only logged-in users can open it.
export default function PassportLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
