"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import styles from "./Navbar.module.css";

const sections = ["Home", "About", "Experience", "Skills", "Projects", "Research", "Education", "Certificates", "Contact"];

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // Theme changes still work if browser storage is disabled.
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const anchors = sections.map(name => document.getElementById(name.toLowerCase()));
    function trackSection() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / (height || 1)));
      header.current?.style.setProperty("--progress", String(progress));
      const atEnd = window.scrollY >= height - 2;
      const index = anchors.reduce((last, element, i) =>
        element && element.getBoundingClientRect().top <= window.innerHeight * .35 ? i : last, 0);
      setActive(atEnd ? "Contact" : sections[index]);
    }
    trackSection();
    const resize = new ResizeObserver(trackSection);
    resize.observe(document.body);
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header className={styles.header} ref={header}>
      <nav aria-label="Main" className={`container ${styles.nav}`}>
        <a className={styles.logo} aria-label="Sawhardo Biswas Sikto, home" href="#home" onClick={() => setOpen(false)}>
          SB<span>.</span>
        </a>
        <div className={styles.actions}>
          <button className={styles.theme} onClick={toggleTheme} aria-label="Toggle dark mode">
            <FiMoon className={styles.moon} />
            <FiSun className={styles.sun} />
          </button>
          <a className={`button ${styles.contact}`} href="#contact" onClick={() => setOpen(false)}>
            Contact <FiArrowUpRight />
          </a>
          <button
            ref={menuButton}
            aria-controls="navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={styles.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <ul id="navigation" className={`${styles.links} ${open ? styles.open : ""}`}>
          {sections.map(name => (
            <li key={name}>
              <a
                href={`#${name.toLowerCase()}`}
                onClick={() => setOpen(false)}
                aria-current={active === name ? "location" : undefined}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
