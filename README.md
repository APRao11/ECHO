<div align="center">

<img src="public/images/echo-logo.png" alt="ECHO logo" width="120" />

# ECHO

### Stories of Mangaluru, waiting to be heard

Every place in Mangaluru has a story: an old fort by the river, a chapel covered in paintings, a beach you reach by ferry.
**ECHO** brings these places and their stories together in one simple website.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)

[About](#about) · [Features](#features) · [Places](#places-on-echo) · [Tech](#tech-used) · [Run it](#getting-started)

</div>

---

## About

Most travel sites only give you a name, a photo and a star rating. They don't tell you **why** a place matters, **when** to go, or **how** to get there.

ECHO is built for **students, tourists and locals** who want to discover Mangaluru properly. Each place comes with:

- its **story** and history
- **opening times** and the **best time to visit**
- **how to reach** it
- a **"Did you know?"** fact most people have never heard

You can save places you like and collect a stamp in your **Coastal Passport** for every place you visit.

---

## Features

### Explore
Browse all the places as cards. **Search** by name, or tap a **category** to filter:
`Heritage & History` · `Culture & Local Life` · `Nature & Coastal`.
Each category shows how many places it has.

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

### Saved Places
Tap **Save** on any place to keep it on your **Saved Places** list.
Your list is stored in your browser, so it **stays after a refresh**.

### Coastal Passport
Mark a place as **Visited** and get a **stamp** in your passport.
- A **progress bar** shows how far you've got (for example, *5 of 12 places visited*)
- **Badges** unlock as you visit more places

### Works on every screen
Designed **mobile-first**: it works on a phone and grows into a wider layout on a laptop. The navbar turns into a menu button on small screens.

### Look and feel
Inspired by the coast: deep sea blues, sand and terracotta, a light coastal line-art background, and **Cinzel** headings with **Lato** body text.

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
| **Next.js 16** (App Router) | Pages and routing. Each folder in `app/` is a page |
| **React 19** | Reusable components with props and state |
| **Tailwind CSS 4** | All the styling, with our own theme colours |
| **React Context + useReducer** | Sharing saved and visited places across every page |
| **localStorage** | Keeping saved and visited places after a refresh |

### How saved and visited places work

```
Click "Save" or "Visited"
        ↓
dispatch an action (TOGGLE_SAVED / TOGGLE_VISITED)
        ↓
reducer updates the list in Context
        ↓
every page that uses the list updates + list is saved to localStorage
```

---

## Project structure

```
ECHO/
├── app/                 → pages (Home, Explore, Saved, Passport, place pages)
├── components/          → Navbar, Footer, PlaceCard, SaveButton, VisitedButton
│   └── ui/              → small reusable pieces: Button, Badge, PageHeader, EmptyState
├── context/             → SavedPlacesContext (saved + visited places)
├── data/places.js       → all place details
└── public/images/       → place photos, logo and background art
```

---

## Getting started

You need **[Node.js](https://nodejs.org)** (version 20 or newer) and **Git**.

```bash
# 1. Get the code
git clone https://github.com/APRao11/ECHO.git
cd ECHO

# 2. Install packages
npm install

# 3. Start the website
npm run dev
```

Then open **http://localhost:3000** in your browser.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site while you work on it |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Builds the final version |
| `npm start` | Runs the final version (after `build`) |

---

<div align="center">

Made with care for Mangaluru 🌊

</div>