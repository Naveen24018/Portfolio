"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./WorkShowcase.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * WorkShowcase
 * A cinematic project showcase: each project is a large alternating
 * image + description row that reveals with a soft mask-wipe and lift
 * as it scrolls into view, echoing the warm-glow / dark atmosphere of
 * the hero above it rather than switching to a generic flat grid.
 *
 * `projects` shape:
 * {
 *   id: string,
 *   title: string,
 *   category: string,      // small eyebrow label, e.g. "Web App"
 *   description: string,
 *   tags: string[],        // tech stack / tools used
 *   image: string,         // path under /public
 *   href?: string           // optional link to live project / case study
 * }
 */
export default function WorkShowcase({
  eyebrow = "Selected Work",
  heading = "Projects worth a closer look.",
  projects = [],
}) {
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.fromTo(
        `.${styles.headingBlock}`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: `.${styles.headingBlock}`,
            start: "top 85%",
          },
        }
      );

      // Each project row: image mask-wipe + content fade, staggered
      rowRefs.current.forEach((row) => {
        if (!row) return;
        const image = row.querySelector(`.${styles.imageMask}`);
        const content = row.querySelector(`.${styles.content}`);

        gsap.fromTo(
          image,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: row,
              start: "top 78%",
            },
          }
        );

        gsap.fromTo(
          content,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: 0.15,
            scrollTrigger: {
              trigger: row,
              start: "top 78%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className={styles.showcase}
      aria-label="Selected work"
    >
      <div className={styles.headingBlock}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.heading}>{heading}</h2>
      </div>

      <div className={styles.rows}>
        {projects.map((project, index) => (
          <article
            key={project.id}
            ref={(el) => (rowRefs.current[index] = el)}
            className={`${styles.row} ${
              index % 2 === 1 ? styles.rowReversed : ""
            }`}
          >
            <div className={styles.imageCol}>
              <div className={styles.imageMask}>
                <a
                  href={project.href || "#"}
                  className={styles.imageLink}
                  aria-label={`View ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className={styles.image}
                    loading="lazy"
                  />
                  <span className={styles.imageGlow} />
                </a>
              </div>
            </div>

            <div className={styles.contentCol}>
              <div className={styles.content}>
                <span className={styles.category}>{project.category}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                {project.tags?.length > 0 && (
                  <ul className={styles.tags}>
                    {project.tags.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}

                {project.href && (
                  <a
                    href={project.href}
                    className={styles.viewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project
                    <ArrowIcon />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
