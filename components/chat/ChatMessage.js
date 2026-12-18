// One chat bubble.
// role = "user" (right side, dark) or "bot" (left side, light)
export default function ChatMessage({ role, text }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-4 py-2 text-sm leading-relaxed sm:max-w-[75%] ${
          isUser ? "bg-sea text-cream" : "border border-sand bg-cream text-ink"
        }`}
      >
        {text}
      </p>
    </div>
  );
}