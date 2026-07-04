"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Certificates.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Certificates
 * A row of "framed credential" cards. Each card leads with an image of
 * the actual certificate (a scan, export, or screenshot) inside a
 * picture-frame border; the badge icon, title, issuer, and date sit
 * below it. If a certificate has no `image`, the card falls back to a
 * plain badge-icon header instead, so this works before and after real
 * certificate images are added.
 *
 * `certificates` shape: { id, title, issuer, date, image?, href? }
 *   `image` — path to a certificate image under /public (e.g.
 *   "/certificates/cert-01.jpg"); omit/leave empty to use the badge
 *   fallback shown previously.
 */
export default function Certificates({
  eyebrow = "Certificates",
  heading = "Credentials worth mentioning.",
  certificates = [
    {
      id: "cert-1",
      title: "Placeholder Certificate Title",
      issuer: "Issuing Organization",
      date: "2024",
      image: "",
      href: "",
    },
    {
      id: "cert-2",
      title: "Placeholder Certificate Title",
      issuer: "Issuing Organization",
      date: "2024",
      image: "",
      href: "",
    },
    {
      id: "cert-3",
      title: "Placeholder Certificate Title",
      issuer: "Issuing Organization",
      date: "2023",
      image: "",
      href: "",
    },
  ],
}) {
  const sectionRef = useRef(null);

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
        `.${styles.certCard}`,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [certificates]);

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className={styles.certificates}
      aria-label="Certificates"
    >
      <div className={styles.headingBlock}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.heading}>{heading}</h2>
      </div>

      <div className={styles.grid}>
        {certificates.map((cert) => {
          const Wrapper = cert.href ? "a" : "div";
          const wrapperProps = cert.href
            ? {
                href: cert.href,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {};

          return (
            <Wrapper
              key={cert.id}
              className={styles.certCard}
              {...wrapperProps}
            >
              {cert.image ? (
                <div className={styles.imageFrame}>
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className={styles.certImage}
                    loading="lazy"
                  />
                  <span className={styles.imageSheen} />
                </div>
              ) : (
                <div className={styles.cardTop}>
                  <BadgeIcon />
                  <span className={styles.date}>{cert.date}</span>
                </div>
              )}

              <div className={styles.cardBody}>
                {cert.image && (
                  <div className={styles.cardTopCompact}>
                    <BadgeIcon small />
                    <span className={styles.date}>{cert.date}</span>
                  </div>
                )}
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                {cert.href && (
                  <span className={styles.verifyLink}>
                    Verify
                    <ArrowIcon />
                  </span>
                )}
              </div>
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
}

function BadgeIcon({ small = false }) {
  const size = small ? 16 : 22;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2l3 5 5.5.8-4 3.9.9 5.5-5.4-2.8-5.4 2.8.9-5.5-4-3.9L9 7l3-5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
