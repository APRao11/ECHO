import ProtectedRoute from "@/components/ProtectedRoute";

// This layout wraps app/chat/page.js, so only logged-in users can open the chat.
export default function ChatLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
