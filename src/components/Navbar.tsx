"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContent}`}>
        <Link href="/" className={styles.logo}>
          SAWHARDO.
        </Link>

        {/* Hamburger Icon */}
        <div className={styles.hamburger} onClick={toggleMenu}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>

        <ul className={`${styles.navLinks} ${isOpen ? styles.navActive : ""}`}>
          <li><Link href="#about" className={styles.navLink} onClick={() => setIsOpen(false)}>ABOUT</Link></li>
          <li><Link href="#skills" className={styles.navLink} onClick={() => setIsOpen(false)}>SKILLS</Link></li>
          <li><Link href="#education" className={styles.navLink} onClick={() => setIsOpen(false)}>EDUCATION</Link></li>
          <li><Link href="#projects" className={styles.navLink} onClick={() => setIsOpen(false)}>PROJECTS</Link></li>
          <li><Link href="#contact" className={styles.navLink} onClick={() => setIsOpen(false)}>CONTACT</Link></li>
        </ul>
      </div>
    </nav>
  );
}
