import PageHeader from "@/components/ui/PageHeader";
import ChatBox from "@/components/chat/ChatBox";

export const metadata = {
  title: "ECHO Guide | ECHO",
};

// Server Component: it only shows the heading and the ChatBox.
// All the chat logic (state, fetch) is inside ChatBox, which is a Client Component.
export default function ChatPage() {
  return (
    <main className="pb-12">
      <PageHeader
        title="ECHO Guide"
        subtitle="Ask about the beaches, temples and places of Mangaluru."
      />
      <ChatBox />
    </main>
  );
}