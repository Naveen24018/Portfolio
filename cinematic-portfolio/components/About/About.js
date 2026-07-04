"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./About.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * About
 * Two-column "portrait + story" section: a still photo on one side,
 * a short bio and a handful of key stats on the other — a quiet pause
 * between the busier hero and work sections.
 *
 * `stats` shape: { id, value, label }
 */
export default function About({
  eyebrow = "About",
  heading = "A little about me.",
  bio = [
    "Placeholder bio paragraph — replace this with a couple of sentences about who you are, what you build, and what drives you as a developer.",
    "Placeholder bio paragraph — add a sentence about your background, current focus, or the kind of projects you're looking for next.",
  ],
  portraitSrc = "/posters/hero-poster.jpg",
  stats = [
    { id: "stat-1", value: "3+", label: "Years building" },
    { id: "stat-2", value: "20+", label: "Projects shipped" },
    { id: "stat-3", value: "5", label: "Core technologies" },
  ],
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.portraitFrame}`,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      gsap.fromTo(
        `.${styles.textCol}`,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      gsap.fromTo(
        `.${styles.statItem}`,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={styles.about}
      aria-label="About"
    >
      <div className={styles.inner}>
        <div className={styles.portraitCol}>
          <div className={styles.portraitFrame}>
            <img
              src={portraitSrc}
              alt="Portrait"
              className={styles.portrait}
            />
            <span className={styles.portraitGlow} />
          </div>
        </div>

        <div className={styles.textCol}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h2 className={styles.heading}>{heading}</h2>

          {bio.map((paragraph, i) => (
            <p key={i} className={styles.bioText}>
              {paragraph}
            </p>
          ))}

          <div className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.id} className={styles.statItem}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
