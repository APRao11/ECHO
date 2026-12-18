"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/passport", label: "Passport" },
  { href: "/saved", label: "Saved Places" },
  { href: "/chat", label: "Chat" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading, logOut } = useAuth();
  const router = useRouter();

  // Show the name if we have one, otherwise the email.
  const displayName = user ? user.displayName || user.email : "";

  async function handleLogout() {
    setIsOpen(false);
    await logOut();
    router.push("/");
  }

  return (
    <header className="border-b border-sand/40 bg-sea">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <Image
            src="/images/echo-logo.png"
            alt="ECHO logo"
            width={68}
            height={68}
            className="rounded-full bg-cream"
          />
          <div>
            <p className="font-serif text-2xl font-bold tracking-[3px] text-cream">ECHO</p>
            <p className="text-[10px] uppercase tracking-[3px] text-sand">
              Stories of the Coast
            </p>
          </div>
        </Link>

        {/* Desktop links (hidden on phones) */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] uppercase tracking-[2px] text-cream transition-colors hover:text-sand"
            >
              {link.label}
            </Link>
          ))}

          {/* Login / Logout (nothing while Firebase is still checking) */}
          {!loading && user && (
            <>
              <span className="max-w-[140px] truncate text-[11px] text-sand" title={displayName}>
                Hi, {displayName}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md border border-sand/60 px-3 py-1.5 text-[11px] uppercase tracking-[2px] text-cream hover:bg-sand hover:text-ink"
              >
                Logout
              </button>
            </>
          )}
          {!loading && !user && (
            <Link
              href="/login"
              className="rounded-md border border-sand/60 px-3 py-1.5 text-[11px] uppercase tracking-[2px] text-cream hover:bg-sand hover:text-ink"
            >
              Login
            </Link>
          )}
        </div>

        {/* Menu button (only on phones) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open menu"
          aria-expanded={isOpen}
          className="rounded-md border border-sand/60 px-3 py-1.5 text-[11px] uppercase tracking-[2px] text-cream md:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile menu: only shows when isOpen is true */}
      {isOpen && (
        <div className="border-t border-sand/30 px-6 pb-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-sand/20 py-3 text-[11px] uppercase tracking-[2px] text-cream hover:text-sand"
            >
              {link.label}
            </Link>
          ))}

          {!loading && user && (
            <>
              <p className="truncate pt-3 text-[11px] text-sand">Hi, {displayName}</p>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full py-3 text-left text-[11px] uppercase tracking-[2px] text-cream hover:text-sand"
              >
                Logout
              </button>
            </>
          )}
          {!loading && !user && (
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block py-3 text-[11px] uppercase tracking-[2px] text-cream hover:text-sand"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
}