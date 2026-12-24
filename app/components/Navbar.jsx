import { assets } from "@/assets/assets";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#certifications", label: "Certifications" },
  { href: "#experience", label: "Experience" },
  { href: "#publication", label: "Publication" },
  { href: "#work", label: "Project" },
  { href: "#contact", label: "Contact" },
];

const Navbar = ({ isDarkMode, toggleTheme }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const updateScrollState = () => setIsScroll(window.scrollY > 50);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState);

    // Cleanup function untuk mencegah memory leak
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>
      <nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${isScroll ? "bg-white/50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-white/20" : ""}`}
      >
        <a href="#top" className="shrink-0 mr-6 2xl:mr-14">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            alt="Gangga - back to top"
            className="w-28 cursor-pointer"
          />
        </a>

        <ul
          className={`hidden lg:flex items-center gap-8 rounded-full px-12 py-3 ${isScroll ? "" : "bg-white/50 shadow-sm dark:border dark:border-white/50 dark:bg-transparent"} dark:text-white`}
        >
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a className="font-ovo" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* shrink-0 menjaga ikon tetap 24px walau menu padat */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            className="shrink-0 cursor-pointer"
          >
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              alt=""
              className="w-6"
            />
          </button>
          <a
            href="#contact"
            className="hidden xl:flex items-center gap-3 px-6 2xl:px-10 py-2.5 border border-gray-500 rounded-full 2xl:ml-4 font-ovo dark:border-white/50 dark:text-white"
          >
            Contact{" "}
            <Image
              src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon}
              alt=""
              className="w-3"
            />
          </a>

          <button
            type="button"
            className="block lg:hidden ml-3 shrink-0 cursor-pointer"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              alt=""
              className="w-6"
            />
          </button>
        </div>

        {/* -- Mobile Menu -- */}
        {/* invisible saat tertutup supaya tautannya tidak bisa difokus keyboard */}
        <div
          id="mobile-menu"
          className={`lg:hidden py-20 px-10 fixed right-0 top-0 w-64 z-50 h-dvh overflow-y-auto bg-rose-50 transition-[translate,visibility] duration-500 dark:bg-darkHover dark:text-white ${isMenuOpen ? "visible translate-x-0" : "invisible translate-x-full"}`}
        >
          <button
            type="button"
            className="absolute right-6 top-6 cursor-pointer"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <Image
              src={isDarkMode ? assets.close_white : assets.close_black}
              alt=""
              className="w-5"
            />
          </button>

          <ul className="flex flex-col gap-4">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a className="font-ovo" onClick={closeMenu} href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
