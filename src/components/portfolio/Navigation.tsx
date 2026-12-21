"use client";

import { navItems, profile } from "@/data/portfolio";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

export default function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled
          ? "border-[hsl(var(--border))] bg-[hsl(var(--background)/0.92)] backdrop-blur-md"
          : "border-transparent bg-[hsl(var(--background)/0.8)] backdrop-blur-sm"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-[hsl(var(--foreground))]"
        >
          {profile.shortName}
        </a>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--foreground))]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.cvPath} className="btn-secondary hidden sm:inline-flex">
            Download CV
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))]"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            <Icon
              icon={theme === "dark" ? "solar:sun-linear" : "solar:moon-linear"}
              width={18}
              height={18}
            />
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon icon={open ? "solar:close-linear" : "solar:hamburger-menu-linear"} width={20} height={20} />
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] xl:hidden"
        >
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-xl px-3 py-3 text-base font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.cvPath}
              className="btn-primary mt-2"
              onClick={() => setOpen(false)}
            >
              Download CV
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
