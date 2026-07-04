"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Contact.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Contact
 * The closing "scene" of the page: a bold heading, a short line of
 * copy, and glass-pill links (email + socials) — built to feel like a
 * confident final beat rather than a plain contact form footer.
 *
 * `links` shape: { id, label, href }
 */
export default function Contact({
  eyebrow = "Get in touch",
  heading = "Let's build something worth watching.",
  subtext = "Open to freelance work, collaborations, and full-time roles. Reach out and I'll get back to you soon.",
  email = "your.email@example.com",
  links = [
    { id: "github", label: "GitHub", href: "https://github.com/" },
    { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/" },
    { id: "twitter", label: "X / Twitter", href: "https://x.com/" },
  ],
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.content} > *`,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={styles.contact}
      aria-label="Contact"
    >
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.content}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.subtext}>{subtext}</p>

        <a href={`mailto:${email}`} className={styles.emailButton}>
          {email}
          <ArrowIcon />
        </a>

        <div className={styles.socialRow}>
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialPill}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <footer className={styles.footer}>
        <p>
          © {new Date().getFullYear()} — Built with Next.js, Three.js &amp;
          GSAP.
        </p>
      </footer>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
