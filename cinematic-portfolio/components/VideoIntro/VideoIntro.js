"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import CinematicLayer from "@/components/CinematicLayer";
import styles from "./VideoIntro.module.css";

const VIDEO_SRC = "/videos/hero.mp4";
const POSTER_SRC = "/posters/hero-poster.jpg";

export default function VideoIntro({
  tagline = "Creative Developer & Digital Storyteller",
  firstName = "Alex",
  lastName = "Rivera",
  subtitle = "Building cinematic, AI-driven digital experiences at the intersection of design, motion, and code.",
  nextSectionId = "about",
}) {
  const sectionRef = useRef(null);
  const fgVideoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const contentRef = useRef(null);
  const hintRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showHint, setShowHint] = useState(true);

  // ---- Keep playing even if the browser auto-pauses on scroll ----
  // The hero uses `position: sticky`, which means as the user scrolls past
  // it, the *next* section visually scrolls over and covers it — even
  // though the hero itself never leaves the DOM or resizes. Some browsers
  // (Chrome in particular) treat a video that's been visually covered like
  // this similarly to one that's scrolled out of the viewport, and will
  // silently pause it as a power-saving measure. This observer explicitly
  // re-asserts play() whenever the hero is intersecting the viewport at
  // all, overriding that heuristic so the video keeps looping regardless
  // of how much of the page has scrolled over it.
  useEffect(() => {
    const section = sectionRef.current;
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!section || !fg || !bg) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && isPlaying) {
            if (fg.paused) fg.play().catch(() => {});
            if (bg.paused) bg.play().catch(() => {});
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isPlaying]);

  // ---- Watchdog: forcibly resume if the browser silently pauses ----
  // Belt-and-suspenders alongside the IntersectionObserver above. Cheap to
  // run, and guarantees recovery even if the pause is triggered by some
  // other browser heuristic this component isn't explicitly watching for.
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPlaying) return; // respect an intentional user pause
      const fg = fgVideoRef.current;
      const bg = bgVideoRef.current;
      if (fg?.paused) fg.play().catch(() => {});
      if (bg?.paused) bg.play().catch(() => {});
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // ---- Belt-and-suspenders loop safety net ----
  // The `loop` attribute on both <video> elements should be sufficient on
  // its own. This listener exists only as a fallback: if anything ever
  // causes the native loop to not engage (e.g. a stricter mobile browser),
  // explicitly seeking back to 0 and calling play() again guarantees
  // continuous playback regardless.
  useEffect(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;

    const restart = (video) => {
      if (!video) return;
      video.currentTime = 0;
      video.play().catch(() => {});
    };
    const onFgEnded = () => restart(fg);
    const onBgEnded = () => restart(bg);

    fg?.addEventListener("ended", onFgEnded);
    bg?.addEventListener("ended", onBgEnded);

    return () => {
      fg?.removeEventListener("ended", onFgEnded);
      bg?.removeEventListener("ended", onBgEnded);
    };
  }, []);

  // ---- Sync both video layers (foreground + blurred background) ----
  const syncVideos = useCallback((action) => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg || !bg) return;

    if (action === "play") {
      fg.play().catch(() => {});
      bg.play().catch(() => {});
    } else if (action === "pause") {
      fg.pause();
      bg.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      syncVideos(next ? "play" : "pause");
      return next;
    });
  }, [syncVideos]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (fgVideoRef.current) fgVideoRef.current.muted = next;
      return next;
    });
    setShowHint(false);
  }, []);

  const scrollToNext = useCallback(() => {
    const target = document.getElementById(nextSectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  }, [nextSectionId]);

  // ---- Keep two video elements time-synced in case of drift ----
  useEffect(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg || !bg) return;

    const resync = () => {
      if (Math.abs(fg.currentTime - bg.currentTime) > 0.25) {
        bg.currentTime = fg.currentTime;
      }
    };
    const interval = setInterval(resync, 4000);
    return () => clearInterval(interval);
  }, []);

  // ---- Auto-hide the "tap for sound" badge after a few seconds ----
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hintRef.current) return;
    if (showHint) {
      gsap.to(hintRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
      });
    } else {
      gsap.to(hintRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: "power2.in",
      });
    }
  }, [showHint]);

  // ---- GSAP entrance animation on mount ----
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        sectionRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2 }
      )
        .fromTo(
          `.${styles.tagline}`,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9 },
          0.4
        )
        .fromTo(
          `.${styles.nameLine}`,
          { opacity: 0, y: 60, letterSpacing: "0.05em" },
          { opacity: 1, y: 0, letterSpacing: "0em", duration: 1.1, stagger: 0.15 },
          0.55
        )
        .fromTo(
          `.${styles.subtitle}`,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9 },
          0.95
        )
        .fromTo(
          `.${styles.controls}`,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8 },
          1.1
        )
        .fromTo(
          `.${styles.scrollIndicator}`,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          1.3
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.hero}
      aria-label="Portfolio introduction"
    >
      {/* Background ambient layer: blurred duplicate of the same video */}
      <div className={styles.bgVideoWrapper}>
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      </div>

      {/* Cinematic dark gradient overlays for readability */}
      <div className={styles.gradientOverlay} />
      <div className={styles.vignetteOverlay} />

      {/* Foreground talking-head video */}
      <div className={styles.fgVideoWrapper}>
        <video
          ref={fgVideoRef}
          className={styles.fgVideo}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
        />
      </div>

      {/* Three.js floating particle / bokeh atmosphere */}
      <CinematicLayer particleCount={130} />

      {/* Landing content */}
      <div ref={contentRef} className={styles.content}>
        <p className={styles.tagline}>{tagline}</p>
        <h1 className={styles.name}>
          <span className={styles.nameLine}>{firstName}</span>
          <span className={styles.nameLine}>{lastName}</span>
        </h1>
        <p className={styles.subtitle}>{subtitle}</p>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.glassButton}
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>

          <button
            type="button"
            className={styles.glassButton}
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? <MutedIcon /> : <UnmutedIcon />}
          </button>
        </div>
      </div>

      {/* Tap for sound badge */}
      <button
        ref={hintRef}
        type="button"
        className={styles.soundHint}
        onClick={toggleMute}
        aria-hidden={!showHint}
      >
        <span className={styles.soundHintPulse} />
        Tap for sound
      </button>

      {/* Scroll indicator */}
      <button
        type="button"
        className={styles.scrollIndicator}
        onClick={scrollToNext}
        aria-label="Scroll to next section"
      >
        <span className={styles.scrollLine} />
        <span className={styles.scrollLabel}>Scroll</span>
      </button>
    </section>
  );
}

/* ---- Inline icon components (no external icon library needed) ---- */

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M7 4.5v15l13-7.5-13-7.5z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" />
      <rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" />
    </svg>
  );
}

function MutedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 9v6h4l5 5V4L8 9H4z"
        fill="currentColor"
      />
      <line x1="16" y1="9" x2="21" y2="14" stroke="currentColor" strokeWidth="1.6" />
      <line x1="21" y1="9" x2="16" y2="14" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function UnmutedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 9v6h4l5 5V4L8 9H4z" fill="currentColor" />
      <path
        d="M16.5 8.5a5 5 0 010 7"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M19 6a8.5 8.5 0 010 12"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
