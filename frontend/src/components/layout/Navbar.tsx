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
    <nav className="px-6 py-4" style={{ background: "#070C18", borderBottom: "1px solid #1E2A3A" }}>
      <div className="mx-auto flex max-w-6xl items-center relative">
        <Link href="/feed" className="text-lg font-bold" style={{ color: "#00CFFF" }}>
          LLM Radar
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ 
                color: pathname === link.href 
                ? "#E2E8F0" 
                : "#475569" }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}