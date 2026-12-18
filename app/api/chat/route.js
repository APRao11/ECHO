// ECHO Guide chat API
// The chat page sends:  POST /api/chat  { messages: [{ role: "user" | "bot", text: "..." }] }
// This route answers:   { reply: "..." }   or   { error: "..." } with status 400 / 500
//
// This file runs ONLY on the server, so the Gemini key is never sent to the browser.

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { HumanMessage, AIMessage } from "@langchain/core/messages";
import { places } from "@/data/places";

// Only the last 20 messages are sent to Gemini, so very long chats stay fast.
const MAX_HISTORY = 20;

// 1. Turn our places data into plain text that Gemini can read.
function buildPlacesText() {
  return places
    .map(
      (place) =>
        `- ${place.name} (${place.category}), ${place.location}. ` +
        `${place.description} Timings: ${place.timings}. ` +
        `Best time: ${place.bestTime}. How to reach: ${place.howToReach}. ` +
        `Did you know: ${place.didYouKnow}`
    )
    .join("\n");
}

// 2. The prompt template: rules for the bot + the chat history.
//    {places} is a variable. MessagesPlaceholder is where the old messages go.
const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are ECHO Guide, a friendly local guide for the ECHO website about Mangaluru.
Answer ONLY using the places listed below. Keep answers short (2 to 5 sentences) and simple.
If the user asks about something not related to these Mangaluru places, politely say you can only help with ECHO's Mangaluru places.
If a detail is not in the list, say you are not sure instead of making it up.

ECHO places:
{places}`,
  ],
  new MessagesPlaceholder("history"),
]);

// 3. Change our { role, text } messages into LangChain message objects.
//    Gemini needs the history to start with a user message, so we skip any
//    bot messages at the start (like a "Hi, I'm ECHO Guide" welcome message).
function toLangChainMessages(messages) {
  const recent = messages.slice(-MAX_HISTORY);
  const firstUser = recent.findIndex((message) => message.role === "user");

  return recent.slice(firstUser).map((message) =>
    message.role === "bot"
      ? new AIMessage(message.text)
      : new HumanMessage(message.text)
  );
}

export async function POST(request) {
  // Check the key first, so we get a clear error if .env.local is missing.
  if (!process.env.GEMINI_API_KEY) {
    return Response.json(
      { error: "GEMINI_API_KEY is missing. Add it to .env.local and restart npm run dev." },
      { status: 500 }
    );
  }

  // Read the body. If it is not valid JSON, reply with 400 (bad request).
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const messages = body?.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Send at least one message." }, { status: 400 });
  }

  const lastMessage = messages[messages.length - 1];
  if (lastMessage.role !== "user" || !lastMessage.text?.trim()) {
    return Response.json({ error: "The last message must be a user question." }, { status: 400 });
  }

  try {
    // 4. The model (Gemini) through LangChain.
    const model = new ChatGoogleGenerativeAI({
      model: "gemini-3.5-flash-lite",
      apiKey: process.env.GEMINI_API_KEY,
      temperature: 0.3, // low = more focused answers
    });

    // 5. The chain: prompt -> model -> plain text.
    const chain = prompt.pipe(model).pipe(new StringOutputParser());

    const reply = await chain.invoke({
      places: buildPlacesText(),
      history: toLangChainMessages(messages),
    });

    return Response.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "ECHO Guide could not answer right now. Please try again." },
      { status: 500 }
    );
  }
}