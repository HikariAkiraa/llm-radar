"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/feed", label: "Feed" },
  { href: "/models", label: "Models" },
  { href: "/papers", label: "Papers" },
  { href: "/trending", label: "Trending" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-zinc-200 bg-white px-6 py-4">
      <div className="mx-auto flex max-w-6xl items-center relative">
        <Link href="/feed" className="text-lg font-bold text-zinc-900">
          LLM Radar
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}