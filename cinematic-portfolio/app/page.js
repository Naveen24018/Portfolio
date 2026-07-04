import NavBar from "@/components/NavBar";
import VideoIntro from "@/components/VideoIntro";
import WorkShowcase from "@/components/WorkShowcase";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import styles from "./page.module.css";

// ---------------------------------------------------------------------------
// PLACEHOLDER CONTENT — replace every value below with your real details.
// Each section component just renders whatever data you pass it, so editing
// here is the only thing you need to do to make this page yours.
// ---------------------------------------------------------------------------

// Work section — replace with your real projects.
// `image` paths point to /public/projects/*.jpg placeholders;
// swap in real screenshots and update title/category/description/tags/href.
const projects = [
  {
    id: "project-01",
    category: "Web Application",
    title: "Digital Event gift & Payment",
    description:
      "Designed and developed a dynamic web application to streamline guest contributions for events. The system allows users to input guest details and contribution amounts, automatically generating a personalized UPI-linked QR code for secure, instant digital payments.",
    tags: ["HTML", "CSS", "JS"],
    image: "/projects/project-01.png",
    href: "https://event-payment.onrender.com",
  },
  {
    id: "project-02",
    category: "Dashboard",
    title: "Portfolio Website",
    description:
      "I am a visual storyteller and designer dedicated to turning creative concepts into high-impact digital experiences. Blending clean, modern aesthetics with dynamic motion, I specialize in crafting distinct brand identities, sharp social media creatives, and cinematic visuals that truly resonate. Driven by a passion for innovation and crisp design, I build compelling narratives that help brands stand out in a crowded digital landscape.",
    tags: ["React", "WebSockets", "D3"],
    image: "/projects/project-02.png",
    href: "https://naveen-pro-portfolio.onrender.com/",
  },
];

// About section — portrait + short bio paragraphs + quick stats.
const aboutBio = [
  "I am a dedicated Bachelor of Computer Applications (BCA) student with a passion for building innovative, user-centered software solutions. With a strong foundation in Python, Java, and front-end technologies, I specialize in developing dynamic web applications that solve real-world problems.",
  "Beyond coding, I am an experienced video and photo editor with a sharp eye for visual storytelling and cinematic design. Having honed my skills using Photoshop and Canva as an editor for the Coding Club, I seamlessly blend robust technical logic with high-quality aesthetics. I thrive in fast-paced environments and am eager to contribute to forward-thinking IT projects.",
];

const aboutStats = [
  { id: "stat-1", value: "Fresher", },
];

// Skills section — two layers, both editable independently:
// `skillTools` drives the icon row (brand logo + name, no percentage).
// `skillGroups` drives the grouped proficiency bars below it.
// Both already reflect your requested stack — adjust levels/names as needed.
const skillTools = [
  { id: "html", name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26" },
  { id: "css", name: "CSS", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvQ_erlRMLiu4LBngPv8l8t8FoNQNtXEG43RHsJIFYFQ&s=10" },
  { id: "js", name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { id: "python", name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
  { id: "java", name: "Java", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4pn_uGfvzRKLVAqc4nmHa0R565Td1fNNZETmYAzB-Og&s=10" },
  { id: "photoshop", name: "Photoshop", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfNP0nXLZAI7ReiP97bMaPa5fdnf9PcDNmO92Y1c88_g&s=10" },
  { id: "capcut", name: "CapCut", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwqyJe8cXE-btMxT-WsTMJQOcoV0C88_7iv7rbZok-Pw&s" }, // no official logo exists — custom glyph used automatically
  { id: "canva", name: "Canva", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeVUEKHKUjTpedl6xl1xChKEKeFaWp0ij074-ijJRDQA&s=10" },
];

const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 75 },
      { name: "JavaScript", level: 61 },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    skills: [
      { name: "Python", level: 75 },
      { name: "Java", level: 50 },
    ],
  },
  {
    id: "creative",
    title: "Creative Tools",
    skills: [
      { name: "Photoshop", level: 70 },
      { name: "CapCut", level: 95 },
      { name: "Canva", level: 95 },
    ],
  },
];

// Certificates section — replace with your real certificates.
// `image` is optional — point it at a real certificate scan/export under
// /public/certificates/ to show it on the card; leave it as "" to fall back
// to the plain badge-icon header. `href` is optional too; set a real
// verify/credential URL to show a "Verify" link.
const certificates = [
  {
    id: "cert-01",
    title: "Web Development",
    issuer: "Internship",
    date: "2025",
    image: "/certificates/cert-01.jpeg",
    href: "",
  },
  {
    id: "cert-02",
    title: "Video Editing Compition",
    issuer: "College Club Activity",
    date: "2026",
    image: "/certificates/cert-02.jpeg",
    href: "",
  },
  {
    id: "cert-03",
    title: "Web Design Compition",
    issuer: "Other college Event",
    date: "2026",
    image: "/certificates/cert-03.jpeg",
    href: "",
  },
  {
    id: "cert-04",
    title: "NPTEL",
    issuer: "Programming in Java",
    date: "2026",
    image: "/certificates/cert-04.png",
    href: "",
  },
];

// Contact section — replace with your real email and social links.
const contactLinks = [
  { id: "github", label: "GitHub", href: "https://github.com/Naveen24018" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/[your-username]",
  },
  { id: "twitter", label: "X / Twitter", href: "https://x.com/itz_Naveen_24" },
  { id: "Instagram", label: "Instagram", href: "https://www.instagram.com/itz_.naveen_24/?__pwa=1" },
  {
    id: "Resume",
    label: "Resume",
    href: "https://drive.google.com/file/d/1l6fK0_S3I7fvN4ziQf3pg-sKKSTmTO5U/view?usp=drive_link",
  }
];

export default function Home() {
  return (
    <>
      <NavBar name="Naveen Kumar" />

      <main className={styles.main}>
        {/* "Prince" was read off the lanyard in your uploaded avatar image —
            replace firstName/lastName below with your actual name. */}
        <VideoIntro
          tagline="Web Developer & Video Editing"
          firstName="Naveen"
          lastName="Kumar"
          subtitle="BCA undergraduate and creative problem-solver specializing in Python, front-end design, and digital media editing."
          nextSectionId="about"
        />

        <About
          eyebrow="About"
          heading="I Am Naveen Kumar."
          bio={aboutBio}
          portraitSrc="/posters/hero-poster.jpg"
          stats={aboutStats}
        />

        <WorkShowcase
          eyebrow="Selected Work"
          heading="Projects worth a closer look."
          projects={projects}
        />

        <Skills
          eyebrow="Skills"
          heading="Tools of the trade."
          tools={skillTools}
          groups={skillGroups}
        />

        <Certificates
          eyebrow="Certificates"
          heading="Credentials earned along the way."
          certificates={certificates}
        />

        <Contact
          eyebrow="Get in touch"
          heading="Let's build something worth watching."
          subtext=" Open to freelance work, collaborations, and full-time roles. Reach out and I'll get back to you soon."
          email="naveen24018@gmail.com"
          links={contactLinks}
        />
      </main>
    </>
  );
}
