"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import arrowIcon from "@/assets/arrow-icon.png";
import arrowIconDark from "@/assets/arrow-icon-dark.png";
import closeIcon from "@/assets/close-black.png";
import closeIconDark from "@/assets/close-white.png";
import headerBackground from "@/assets/header-bg-color.png";
import logo from "@/assets/logo.png";
import logoDark from "@/assets/logo_dark.png";
import menuIcon from "@/assets/menu-black.png";
import menuIconDark from "@/assets/menu-white.png";
import ThemeImage from "./ThemeImage";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#certifications", label: "Certifications" },
  { href: "#experience", label: "Experience" },
  { href: "#publication", label: "Publication" },
  { href: "#work", label: "Project" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 50);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={headerBackground} alt="" className="w-full" />
      </div>

      <nav
        aria-label="Main"
        className={`w-full fixed top-0 px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-40 ${isScrolled ? "bg-white/50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-none dark:border-b dark:border-white/20" : ""}`}
      >
        <a
          href="#top"
          aria-label="Gangga, back to top"
          className="shrink-0 mr-6 2xl:mr-14"
        >
          <ThemeImage light={logo} dark={logoDark} className="w-28" />
        </a>

        <ul
          className={`hidden lg:flex items-center gap-8 rounded-full px-12 py-3 ${isScrolled ? "" : "bg-white/50 shadow-sm dark:border dark:border-white/50 dark:bg-transparent"}`}
        >
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden xl:flex items-center gap-3 px-6 2xl:px-10 py-2.5 border border-gray-500 rounded-full 2xl:ml-4 dark:border-white/50"
          >
            Contact
            <ThemeImage
              light={arrowIcon}
              dark={arrowIconDark}
              className="w-3"
            />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="lg:hidden shrink-0 p-2 -mr-2 cursor-pointer"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <ThemeImage light={menuIcon} dark={menuIconDark} className="w-6" />
          </button>
        </div>
      </nav>

      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`lg:hidden fixed inset-0 z-40 bg-black/40 transition-[opacity,visibility] duration-300 ${isMenuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      />

      {/* invisible saat tertutup supaya tautannya tidak bisa difokus keyboard */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`lg:hidden fixed right-0 top-0 z-50 w-64 max-w-[80vw] h-dvh overflow-y-auto py-20 px-10 bg-rose-50 transition-[translate,visibility] duration-300 dark:bg-darkHover ${isMenuOpen ? "visible translate-x-0" : "invisible translate-x-full"}`}
      >
        <button
          type="button"
          className="absolute right-4 top-4 p-2 cursor-pointer"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <ThemeImage light={closeIcon} dark={closeIconDark} className="w-5" />
        </button>

        <ul className="flex flex-col gap-2">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a className="block py-1" onClick={closeMenu} href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
