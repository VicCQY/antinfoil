"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AnTinfoil
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/articles" className="hover:text-teal transition-colors">
              Articles
            </Link>
            <Link href="/about" className="hover:text-teal transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-teal transition-colors">
              Contact
            </Link>
            <a
              href="https://nokool.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal hover:text-teal-dark transition-colors font-medium"
            >
              NoKool &mdash; Track Politicians &rarr;
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3 text-sm">
            <Link href="/articles" className="hover:text-teal" onClick={() => setMenuOpen(false)}>
              Articles
            </Link>
            <Link href="/about" className="hover:text-teal" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="hover:text-teal" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
            <a
              href="https://nokool.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal font-medium"
            >
              NoKool &mdash; Track Politicians &rarr;
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
