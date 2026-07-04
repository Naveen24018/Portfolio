"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Skills.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Brand icons are loaded live from the simple-icons CDN (cdn.simpleicons.org),
// which serves official, correctly-colored SVG logos — no local image files
// needed. CapCut has no official icon in that library (confirmed against
// their icon-request tracker), so it uses a small custom inline SVG glyph
// instead of risking a broken/inaccurate logo.
const DEFAULT_TOOLS = [
  { id: "html", name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26" },
  { id: "css", name: "CSS", icon: "https://cdn.simpleicons.org/css3/1572B6" },
  { id: "js", name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { id: "python", name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
  { id: "java", name: "Java", icon: "https://cdn.simpleicons.org/java/EA2D2E" },
  { id: "photoshop", name: "Photoshop", icon: "https://cdn.simpleicons.org/adobephotoshop/31A8FF" },
  { id: "capcut", name: "CapCut", icon: null }, // no official logo — custom glyph used
  { id: "canva", name: "Canva", icon: "https://cdn.simpleicons.org/canva/00C4CC" },
];

const DEFAULT_GROUPS = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    id: "backend",
    title: "Programming",
    skills: [
      { name: "Python", level: 75 },
      { name: "Java", level: 70 },
    ],
  },
  {
    id: "creative",
    title: "Creative Tools",
    skills: [
      { name: "Photoshop", level: 70 },
      { name: "CapCut", level: 75 },
      { name: "Canva", level: 85 },
    ],
  },
];

/**
 * Skills
 * Two layers: a row of recognizable brand-icon tiles up top (the quick,
 * at-a-glance "what I use" view), and grouped proficiency-bar cards below
 * for anyone who wants more detail. `tools` drives the icon row; `groups`
 * drives the bars — both default to the same 8-tool set so this works
 * out of the box, but they're independent props.
 *
 * `tools` shape: { id, name, icon } — `icon` is a full image URL, or
 *   `null`/omitted to fall back to the custom glyph (used for CapCut).
 * `groups` shape: { id, title, skills: [{ name, level }] }  // level: 0–100
 */
export default function Skills({
  eyebrow = "Skills",
  heading = "Tools I reach for.",
  tools = DEFAULT_TOOLS,
  groups = DEFAULT_GROUPS,
}) {
  const sectionRef = useRef(null);
  const barRefs = useRef([]);

  // Flat index counter reset on each render so the ref callback below
  // assigns to a stable slot per skill instead of growing unbounded.
  let barIndex = 0;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.headingBlock}`,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
        }
      );

      gsap.fromTo(
        `.${styles.toolTile}`,
        { opacity: 0, y: 24, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );

      gsap.fromTo(
        `.${styles.groupCard}`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
        }
      );

      // animate each fill bar to its target width once visible
      barRefs.current.forEach((bar) => {
        if (!bar) return;
        const target = bar.dataset.level;
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: bar, start: "top 90%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [tools, groups]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={styles.skills}
      aria-label="Skills"
    >
      <div className={styles.headingBlock}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.heading}>{heading}</h2>
      </div>

      {/* Icon row — quick visual recognition of the core toolset */}
      <div className={styles.toolGrid}>
        {tools.map((tool) => (
          <div key={tool.id} className={styles.toolTile}>
            <div className={styles.toolIconWrap}>
              {tool.icon ? (
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className={styles.toolIcon}
                  loading="lazy"
                />
              ) : (
                <CapCutGlyph className={styles.toolIcon} />
              )}
            </div>
            <span className={styles.toolName}>{tool.name}</span>
          </div>
        ))}
      </div>

      {/* Grouped proficiency bars — more detail for anyone who scrolls further */}
      <div className={styles.groupGrid}>
        {groups.map((group) => (
          <div key={group.id} className={styles.groupCard}>
            <h3 className={styles.groupTitle}>{group.title}</h3>

            <ul className={styles.skillList}>
              {group.skills.map((skill) => (
                <li key={skill.name} className={styles.skillItem}>
                  <div className={styles.skillRow}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillLevel}>{skill.level}%</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      data-level={skill.level}
                      ref={(el) => {
                        barRefs.current[barIndex] = el;
                        barIndex += 1;
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// A simple, neutral "clip/edit" glyph standing in for CapCut, which has no
// official logo in the simple-icons library this section otherwise uses.
function CapCutGlyph({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8 9l3 3-3 3M13 15h3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
