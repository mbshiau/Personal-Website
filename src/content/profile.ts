import type { Profile } from "./types";

export const profile: Profile = {
  name: "Mark",
  badge: "Carnegie Mellon University",
  // TODO: make this yours: major, class year, or a joke stat.
  stat: "Student at Carnegie Mellon University",
  // TODO: rewrite in your own voice. Keep it 2–3 sentences, not a LinkedIn summary.
  bio: [
    "Hi, I'm Mark. I'm a student at Carnegie Mellon, and this is my corner of the internet.",
    "The albums below cover my work, research, and projects. Everything else is the stuff I can't stop talking about.",
  ],
  // Warm wood tones sampled from the header photo.
  hero: { from: "#4a2f1c", to: "#1a120c", pattern: "rings" },
  photo: {
    src: "/images/hero-2400.jpg",
    srcSet: "/images/hero-1200.jpg 1200w, /images/hero-2400.jpg 2400w",
    alt: "Mark walking along a wooden veranda beside paper screens and trees",
    position: "center 62%",
    mobilePosition: "64% center",
    grayscale: false, // set to true for black and white
  },
  // avatar: "/images/mark.jpg",
  // Links with an empty href are hidden.
  links: [
    { kind: "github", label: "GitHub", href: "" }, // e.g. https://github.com/<username>
    { kind: "linkedin", label: "LinkedIn", href: "" }, // e.g. https://www.linkedin.com/in/<handle>
    { kind: "email", label: "Email", href: "" }, // e.g. mailto:you@example.com
    { kind: "resume", label: "Résumé", href: "" }, // e.g. /resume.pdf (put the file in /public)
  ],
};
