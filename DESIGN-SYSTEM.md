# ECHO Design System

The colours, fonts and components we use across ECHO.
All colours are set in `app/globals.css` inside `@theme`, so we use them as Tailwind classes (for example `bg-navy`, `text-terracotta`).

## Colours

| Role | Name | Hex | Tailwind class | Where we use it |
|---|---|---|---|---|
| Primary | Navy | `#183B4E` | `navy` | Navbar, headings, links |
| Secondary | Sea | `#244C50` | `sea` | Secondary buttons, footer |
| Accent | Sand | `#D9BE91` | `sand` | Primary buttons, borders |
| Accent 2 | Terracotta | `#A6533C` | `terracotta` | Button hover, Heritage badge |
| Background | Cream | `#F7F3EA` | `cream` | Page background (with BG.png pattern) |
| Text | Ink | `#292C29` | `ink` | Body text |
| Success | Teal | `#477D78` | `teal` | "Visited" button, Nature badge |
| Error | Terracotta | `#A6533C` | `text-terracotta` | Login and chat error messages |

## Typography

| Use | Font | Style |
|---|---|---|
| Font family (headings) | **Cinzel** (serif) | `font-serif`, set on h1–h4 |
| Font family (body) | **Lato** (sans-serif) | `font-sans`, set on body |
| Page heading | Cinzel | `text-3xl` to `text-4xl` (hero: `text-6xl`) |
| Section heading | Cinzel | `text-xl` to `text-2xl` |
| Body text | Lato | `text-base` |
| Button text | Lato | `text-sm`, bold, UPPERCASE, wide letter spacing |
| Small text (badges, labels) | Lato | `text-xs` / 11px, bold, UPPERCASE |

Fonts are loaded with `next/font/google` in `app/layout.js`.

## Reusable components

| Component | File | What it does |
|---|---|---|
| Button | `components/ui/Button.js` | 3 variants: `primary`, `secondary`, `outline`. Becomes a link if given `href` |
| Badge | `components/ui/Badge.js` | Category tag, colour changes by category |
| PageHeader | `components/ui/PageHeader.js` | Title + subtitle at the top of a page |
| EmptyState | `components/ui/EmptyState.js` | Message shown when a list is empty |
| Navbar | `components/Navbar.js` | Top menu, small uppercase links, mobile menu |
| Footer | `components/Footer.js` | Bottom of every page |
| PlaceCard | `components/PlaceCard.js` | Photo, name, category; links to the place page |
| SaveButton | `components/SaveButton.js` | Save / unsave a place |
| VisitedButton | `components/VisitedButton.js` | Mark visited (teal when done) |
| ChatBox, ChatMessage | `components/chat/` | Chat window and message bubbles |

## Layout rules

- Mobile first: design for phone, then add `md:` / `lg:` classes for bigger screens
- Rounded corners: `rounded-md` for buttons, `rounded-full` for badges
- Same button and badge styles on every page, so the site looks consistent