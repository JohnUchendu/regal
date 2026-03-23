"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "About" },
  { href: "/press", label: "Press" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        style={{ height: "var(--nav-h)" }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 transition-all duration-500
          ${scrolled ? "bg-white/97 backdrop-blur-md border-b border-warm-gray" : "bg-transparent border-b border-transparent"}`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-2xl font-light tracking-[0.25em] uppercase text-regal hover:text-oxblood transition-colors duration-300"
          style={{ cursor: "none" }}
        >
          REGAL
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10 list-none">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  style={{ cursor: "none" }}
                  className={`nav-underline font-light text-[11px] tracking-[0.2em] uppercase transition-colors duration-300
                    ${active ? "text-oxblood" : "text-regal hover:text-oxblood"}`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="https://www.instagram.com/regal.official_"
            target="_blank"
            rel="noopener noreferrer"
            style={{ cursor: "none" }}
            className="font-light text-[11px] tracking-[0.15em] text-text-gray hover:text-oxblood transition-colors duration-300"
          >
            @regal.official_
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <span
            className={`block w-6 h-px bg-regal transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[6px]" : ""}`}
          />
          <span
            className={`block w-6 h-px bg-regal transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-px bg-regal transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col justify-center items-center gap-8 transition-all duration-500
          ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ paddingTop: "var(--nav-h)" }}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="font-serif text-4xl font-light text-regal hover:text-oxblood transition-colors duration-300"
          >
            {label}
          </Link>
        ))}
        <a
          href="https://www.instagram.com/regal.official_"
          target="_blank"
          rel="noopener noreferrer"
          className="font-light text-xs tracking-widest text-text-gray mt-4"
        >
          @regal.official_
        </a>
      </div>
    </>
  );
}
