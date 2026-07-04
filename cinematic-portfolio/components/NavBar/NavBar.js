"use client";

import { useEffect, useState, useCallback } from "react";
import styles from "./NavBar.module.css";

const LINKS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

/**
 * NavBar
 * A slim, glassmorphism nav bar that appears once the user scrolls past
 * the hero (so it never competes with the hero's own entrance animation),
 * with smooth-scroll links to each section below.
 */
export default function NavBar({ name = "Naveen Kumar" }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track which section is currently in view for an active nav state
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback((e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <nav
      className={`${styles.navBar} ${isVisible ? styles.visible : ""}`}
      aria-label="Section navigation"
    >
      <a
        href="#top"
        className={styles.brand}
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        {name}
      </a>

      <ul className={styles.links}>
        {LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              className={`${styles.link} ${
                activeId === link.id ? styles.linkActive : ""
              }`}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
