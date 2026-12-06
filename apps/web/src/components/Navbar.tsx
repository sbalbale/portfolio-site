"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

const navItems = [
  { name: "About", id: "about", href: "/#about" },
  { name: "Experience", id: "experience", href: "/#experience" },
  { name: "Projects", id: "projects", href: "/#projects" },
  { name: "Research", id: "research", href: "/#research" },
  { name: "Skills", id: "skills", href: "/#skills" },
  { name: "Contact", id: "contact", href: "/#contact" },
];

const iconButton =
  "grid place-items-center h-9 w-9 rounded-lg text-subtle hover:text-foreground hover:bg-raised transition-colors duration-150 ease-standard cursor-pointer";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    // Track which top-level section fills the viewport
    const sections = Array.from(
      document.querySelectorAll("main > div[id], main > section[id]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.5 },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.split("#")[1];

    // If not on the home page, navigate there with the hash
    if (window.location.pathname !== "/") {
      window.location.href = href;
      return;
    }

    setTimeout(() => {
      const elem = document.getElementById(targetId);
      if (elem) {
        const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }, 150);
  };

  const solid = scrolled || mobileMenuOpen;

  const themeIcon = mounted ? (
    resolvedTheme === "dark" ? (
      <Sun className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
    ) : (
      <Moon className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
    )
  ) : (
    <span className="w-[18px] h-[18px]" />
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-150 ease-standard ${
        solid
          ? "bg-background/90 backdrop-blur-sm border-line"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-[76rem] mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
        <a
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-lg font-semibold text-foreground rounded-lg"
          aria-label="Sean Balbale, home"
        >
          SB<span className="text-primary">.</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          <nav aria-label="Primary" className="flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`text-sm transition-colors duration-150 ease-standard ${
                    isActive ? "text-foreground" : "text-subtle hover:text-foreground"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/resume"
              className="inline-flex items-center h-9 px-4 rounded-lg border border-line text-sm text-foreground hover:bg-raised transition-colors duration-150 ease-standard"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className={iconButton}
              aria-label="Toggle color theme"
            >
              {themeIcon}
            </button>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            className={iconButton}
            aria-label="Toggle color theme"
          >
            {themeIcon}
          </button>
          <button
            type="button"
            className={iconButton}
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute top-16 inset-x-0 z-40 bg-background border-b border-line"
          >
            <nav aria-label="Mobile" className="flex flex-col px-6 py-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center h-11 text-base transition-colors duration-150 ease-standard ${
                      isActive ? "text-foreground" : "text-subtle hover:text-foreground"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              <a
                href="/resume"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center h-11 text-base text-subtle hover:text-foreground transition-colors duration-150 ease-standard"
              >
                Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
