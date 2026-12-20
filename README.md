<div align="center">

<img src="public/images/echo-logo.png" alt="ECHO logo" width="120" />

# ECHO

### Stories of Mangaluru, waiting to be heard

Every place in Mangaluru has a story: an old fort by the river, a chapel covered in paintings, a beach you reach by ferry.
**ECHO** brings these places and their stories together in one simple website.

**Live site: https://echo-mangaluru-eight.vercel.app/**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_+_Realtime_DB-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Gemini](https://img.shields.io/badge/Gemini-LangChain-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)

[About](#about) · [Features](#features) · [Places](#places-on-echo) · [Tech](#tech-used) · [Run it](#getting-started) · [Deploy](#deployment)

</div>

---

## About

Most travel sites only give you a name, a photo and a star rating. They don't tell you **why** a place matters, **when** to go, or **how** to get there.

ECHO is built for **students, tourists and locals** who want to discover Mangaluru properly. Each place comes with:

- its **story** and history
- **opening times** and the **best time to visit**
- **how to reach** it
- a **"Did you know?"** fact most people have never heard

Sign in to save places, write your own notes, collect stamps in your **Coastal Passport**, and ask the **ECHO Guide** chatbot about Mangaluru.

---

## Features

### Explore
Browse all the places as cards. **Search** by name, or tap a **category** to filter:
`Heritage & History` · `Culture & Local Life` · `Nature & Coastal`.

### Place pages
Every place has its own page (`/places/1`, `/places/2`, …) with:

| Section | What it shows |
|---|---|
| Story | The history and meaning of the place |
| Timings | When it is open |
| Best time to visit | For example, sunset or early morning |
| How to reach | Bus, auto, ferry or road |
| Did you know? | A short surprising fact |
| Map | A Google Map showing where it is |
| From Wikipedia | A short summary loaded live from Wikipedia |

### Login (Firebase Authentication)
- Sign up / log in with **email and password**
- Or **Continue with Google**
- **Log out** from the navbar
- **Saved**, **Passport** and **Chat** pages are **protected**: if you are not logged in, you are sent to `/login`

### Saved Places (Firebase Realtime Database)
Tap **Save** on any place. Your list is stored **in the cloud under your account**, so it follows you to any device.

| CRUD | In ECHO |
|---|---|
| **Create** | Save a place / mark it visited |
| **Read** | See your list on Saved and Passport |
| **Update** | Write or edit your own **note** on a saved place |
| **Delete** | Remove a saved place / unmark visited |

### Coastal Passport
Mark a place as **Visited** and get a **stamp** in your passport.
- A **progress bar** shows how far you've got (for example, *5 of 12 places visited*)
- **Badges** unlock as you visit more places

### ECHO Guide (AI chatbot)
Ask questions like *"Which beach is best for sunset?"* or *"How do I reach Sultan Battery?"*
- Built with **Google Gemini** + **LangChain** inside a Next.js API route (`/api/chat`)
- Answers only about Mangaluru places, using ECHO's own place data
- Remembers the conversation (the whole message history is sent each time)

---

## Places on ECHO

| Heritage & History | Nature & Coastal | Culture & Local Life |
|---|---|---|
| Sultan Battery | Tannirbhavi Beach | Kudroli Gokarnath Temple |
| St. Aloysius Chapel | Panambur Beach | Pabbas |
| Kadri Manjunath Temple | Pilikula Nisargadhama | |
| Mangaladevi Temple | Ullal Beach | |
| Rosario Cathedral | Sasihithlu Beach | |

---

## Tech used

| Tool | What we used it for |
|---|---|
| **Next.js 16** (App Router) | Pages, routing and the `/api/chat` API route |
| **React 19** | Reusable components with props and state |
| **Tailwind CSS 4** | All the styling, with our own theme colours |
| **React Context + useReducer** | `AuthContext` (logged-in user) and `SavedPlacesContext` (saved + visited places) |
| **Firebase Authentication** | Email/password and Google sign-in |
| **Firebase Realtime Database** | Saved places, notes and visited places for each user |
| **Wikipedia REST API** | Live summary on each place page (with loading, error and empty states) |
| **Google Gemini + LangChain** | The ECHO Guide chatbot |
| **Vercel** | Hosting the live site |

### How saved places work

```
Click "Save" / "Visited" / edit note
        ↓
write to Realtime Database at users/<your uid>/...
        ↓
onValue listener sees the change
        ↓
dispatch LOAD → reducer updates Context → every page updates
```

### Database structure

```
users/
  <uid>/
    saved/<placeId>:   { note: "", savedAt: 1734400000000 }
    visited/<placeId>: true
```

### How the chatbot works

```
Chat page sends POST /api/chat  { messages: [...] }
        ↓
API route builds a prompt with ECHO's place data + chat history
        ↓
LangChain: prompt → Gemini → text
        ↓
returns { reply: "..." }  → shown in the chat
```

The Gemini key is only used on the server (inside the API route), so it never reaches the browser.

---

## Project structure

```
ECHO/
├── app/
│   ├── page.js              → Home
│   ├── explore/             → Explore (search + categories)
│   ├── places/[id]/         → Place page
│   ├── login/               → Login / sign up
│   ├── saved/               → Saved places (protected)
│   ├── passport/            → Coastal Passport (protected)
│   ├── chat/                → ECHO Guide chat (protected)
│   └── api/chat/route.js    → Gemini + LangChain API route
├── components/              → Navbar, Footer, PlaceCard, SaveButton, VisitedButton,
│   │                          NoteEditor, PlaceWiki, ProtectedRoute
│   ├── chat/                → ChatBox, ChatMessage
│   └── ui/                  → Button, Badge, PageHeader, EmptyState
├── context/                 → AuthContext, SavedPlacesContext
├── lib/firebase.js          → Firebase setup (auth + db)
├── data/places.js           → all place details
├── database.rules.json      → Realtime Database security rules
├── .env.example             → list of keys you need (no real values)
└── public/images/           → place photos, logo and background art
```

Other documents: [PRODUCT-ASSUMPTIONS.md](PRODUCT-ASSUMPTIONS.md) · [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) · [Wireframe](wireframe/wireframe.png)

---

## Getting started

You need **[Node.js](https://nodejs.org)** (version 20 or newer) and **Git**.

### 1. Get the code

```bash
git clone https://github.com/APRao11/ECHO.git
cd ECHO
npm install
```

### 2. Set up Firebase

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and create a project.
2. **Authentication** → Sign-in method → turn on **Email/Password** and **Google**.
3. **Realtime Database** → Create database.
4. Realtime Database → **Rules** → paste the contents of `database.rules.json` → **Publish**.
5. Project settings → **Your apps** → add a **Web app** → copy the config values.

### 3. Get a Gemini API key

Go to [aistudio.google.com/apikey](https://aistudio.google.com/apikey) and create a key.

### 4. Add your keys

Make a copy of `.env.example` and name it `.env.local`:

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in every value:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_DATABASE_URL=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
GEMINI_API_KEY=
```

> ⚠️ **Never commit `.env.local`.** It is already in `.gitignore`. Only `.env.example` (with empty values) is in the repo.

### 5. Run it

```bash
npm run dev
```

Then open **http://localhost:3000**.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site while you work on it |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Builds the site for production |
| `npm start` | Runs the production build |

---

## Deployment

ECHO is deployed on **Vercel**: **https://echo-mangaluru-eight.vercel.app/**



---

## Team

| Member | Worked on |
|---|---|
| **Adithi Rao (AR)** | UI and theme, Firebase setup, login + Google sign-in, protected pages, chat page UI, README |
| **Dhanvitha S (DS)** | Place data and Context, place pages + Passport, Wikipedia API, Realtime Database CRUD + rules, chatbot API route, deployment |

---

<div align="center">

Made with care for Mangaluru 🌊

</div>