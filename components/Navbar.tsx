"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { CloseIcon, LogoMark, MenuIcon } from "./icons";

const navLinks = [
  { label: "home", id: "home" },
  { label: "experience", id: "experience" },
  { label: "projects", id: "projects" },
  { label: "skills", id: "skills" },
  { label: "about-me", id: "about-me" },
  { label: "achievements", id: "achievements" },
  { label: "contacts", id: "contacts" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = (id: string) =>
    `transition-colors hover:text-white ${active === id ? "text-white" : "text-gray"}`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-gray/10 bg-bg/90 backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="container-px flex h-[72px] items-center justify-between"
        >
          <a
            href="#home"
            className="flex items-center gap-2 text-base font-bold text-white"
          >
            <LogoMark className="h-5 w-5 text-accent" />
            {profile.shortName}
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`text-sm ${linkClass(link.id)}`}
                >
                  <span className="text-accent">#</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="text-white lg:hidden"
          >
            <MenuIcon className="h-7 w-7" />
          </button>
        </nav>
      </header>

      {/* Mobile overlay menu. It sits outside the header on purpose: the
          header's backdrop blur would otherwise trap this fixed overlay inside
          the 72px header bar once the page is scrolled. `inert` keeps its
          links out of the tab order and away from screen readers while it is
          closed. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-0 z-50 bg-bg/95 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="container-px flex h-[72px] items-center justify-between">
          <span className="flex items-center gap-2 text-base font-bold text-white">
            <LogoMark className="h-5 w-5 text-accent" />
            {profile.shortName}
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="text-white"
          >
            <CloseIcon className="h-7 w-7" />
          </button>
        </div>
        <ul className="mt-10 flex flex-col items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`text-xl ${linkClass(link.id)}`}
              >
                <span className="text-accent">#</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
