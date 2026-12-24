"use client";
import { useEffect, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Certifications from "./components/Certifications";
import Experience from "./components/Experience";
import Publication from "./components/Publication";
import Work from "./components/Work";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Tema awal sudah dipasang oleh skrip di layout.js, di sini cukup dibaca
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsDarkMode(document.documentElement.classList.contains("dark"));
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains("dark");

    document.documentElement.classList.toggle("dark", nextIsDark);
    setIsDarkMode(nextIsDark);

    // Kunci lama "theme" tidak dipakai: versi lama mengisinya tanpa klik pengunjung
    try {
      localStorage.setItem("theme-choice", nextIsDark ? "dark" : "light");
    } catch {
      // Penyimpanan diblokir browser: tema tetap berganti, hanya tidak tersimpan
    }
  };

  return (
    <>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <Header isDarkMode={isDarkMode} />
      <About isDarkMode={isDarkMode} />
      <Certifications isDarkMode={isDarkMode} />
      <Experience />
      <Publication />
      <Work isDarkMode={isDarkMode} />
      <Contact isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} />
    </>
  );
}
