import type { Profile } from "./types";

export const profile: Profile = {
  name: "Mark Shiau",
  badge: "Verified",
  // TODO: make this yours: major, class year, or a joke stat.
  stat: "Student at Carnegie Mellon University",
  // Links: write [text](https://url) inside a sentence.
  bio: [
    "Hey! I’m a second year student at Carnegie Mellon studying Statistics and Machine Learning & Artificial Intelligence. I’m currently a teaching assistant for 15-112 ([Fundamentals of Programming](https://www.cs.cmu.edu/~112/)) and research assistant with the McLearn Lab. Feel free to click though my popular songs to learn a bit more about me personally and to go though my Discography to learn about my work experience, blogs, and future endeavors :)",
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
    { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/mark-shiau/" },
    { kind: "github", label: "GitHub", href: "https://github.com/mbshiau" },
    { kind: "email", label: "Email", href: "mailto:mark.b.shiau@gmail.com" },
    { kind: "resume", label: "Résumé", href: "" }, // e.g. /resume.pdf (put the file in /public)
  ],
};
