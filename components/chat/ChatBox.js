"use client";

import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";

// The first message everyone sees. The API route skips bot messages at the start,
// so this welcome message is never sent to Gemini as a question.
const welcomeMessage = {
  role: "bot",
  text: "Hi! I'm ECHO Guide. Ask me about any place on ECHO, like timings, how to reach it or the best time to visit.",
};

export default function ChatBox() {
  const [messages, setMessages] = useState([welcomeMessage]); // the chat history
  const [input, setInput] = useState(""); // what the user is typing
  const [loading, setLoading] = useState(false); // true while waiting for the bot
  const [error, setError] = useState(""); // error text to show, "" = no error

  // A ref points to the message list box, so we can scroll it.
  const listRef = useRef(null);

  // Every time a message is added (or loading changes), scroll to the bottom.
  useEffect(() => {
    const list = listRef.current;
    list.scrollTop = list.scrollHeight;
  }, [messages, loading]);

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    const text = input.trim();
    if (!text || loading) return;

    // 1. Add the user's message to the history and clear the input.
    const newMessages = [...messages, { role: "user", text }];
    setMessages(newMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      // 2. Send the WHOLE history to our API route, so the bot remembers the chat.
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await response.json();

      // 3. If the route sent an error (status 400 / 500), jump to catch.
      if (!response.ok) {
        throw new Error(data.error);
      }

      // 4. Add the bot's reply to the history.
      setMessages([...newMessages, { role: "bot", text: data.reply }]);
    } catch (err) {
      // Show the error, take back the failed message and put it in the input again,
      // so the user can press Send to try again.
      setError(err.message || "ECHO Guide could not answer. Please try again.");
      setMessages(messages);
      setInput(text);
    } finally {
      setLoading(false); // runs after success AND after error
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <div className="overflow-hidden rounded-xl border border-sand bg-white shadow-sm">
        {/* Message list (scrolls inside the box) */}
        <div ref={listRef} className="h-[60vh] space-y-3 overflow-y-auto p-4 sm:p-6">
          {messages.map((message, index) => (
            <ChatMessage key={index} role={message.role} text={message.text} />
          ))}

          {loading && <p className="text-sm italic text-teal">ECHO Guide is typing...</p>}
        </div>

        {/* Error message (only when there is an error) */}
        {error && (
          <p className="border-t border-sand px-4 py-2 text-sm text-terracotta">{error}</p>
        )}

        {/* Input + Send button */}
        <form onSubmit={handleSubmit} className="flex gap-2 border-t border-sand p-3 sm:p-4">
          <label htmlFor="chat-input" className="sr-only">
            Your question
          </label>
          <input
            id="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a place..."
            disabled={loading}
            className="min-w-0 flex-1 rounded-md border border-sand bg-cream px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-md bg-sea px-4 py-2 text-sm font-bold uppercase tracking-wider text-cream hover:bg-teal disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}