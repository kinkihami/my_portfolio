"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE_DATA } from "@/content/profile";

const NAV_LINKS = [
  { href: "#projects", label: "Apps" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="container nav__row">
        <a href="#top" className="nav__mark" aria-label={`${PROFILE_DATA.name}, back to top`} onClick={() => setOpen(false)}>
          {PROFILE_DATA.initials}
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
        <nav id="nav-links" className="nav__links" data-open={open} aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
