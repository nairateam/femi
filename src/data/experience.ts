export interface Experience {
  company: string;
  role: string;
  duration: string;
  logo?: string;
  details?: string;
}

export const experiences: Experience[] = [
  {
    company: "Native Brands",
    role: "Frontend Developer",
    duration: "August 2024 - Present",
    logo: "/work/acedboard.jpg",
    details:
      "Developing and maintaining custom frontend features using Next.js, JavaScript, and TailwindCSS. Integrated Contentful to dynamically load blog content and product information. Collaborate with the design team to turn UI concepts into responsive, polished interfaces while improving performance and accessibility across pages.",
  },
  {
    company: "Acedboard",
    role: "Frontend Developer",
    duration: "Aug 2024 - Aug 2025",
    logo: "/work/acedboard.jpg",
    details:
      "Worked on the website and dashboard frontend using Next.js and JavaScript. Connected the frontend to Contentful for blog and resource management, ensuring smooth data flow across pages. Contributed to UI development, component structure, API integrations, and general performance improvements.",
  },
  {
    company: "Native Brands (Earlier Role)",
    role: "WordPress → Frontend Developer Transition",
    duration: "Aug 2024 - Dec 2024",
    logo: "/work/atc.png",
    details:
      "Started with building custom WordPress themes and layouts, then transitioned into frontend development using JavaScript and modern frameworks. Integrated Strapi for content management, fetching content through APIs and structuring pages for improved maintainability. Gained experience working with Redux, Zustand, and RTK for state management on various projects.",
  },
  {
    company: "WC Digital Agency",
    role: "WordPress Developer",
    duration: "Feb 2023 - Dec 2025",
    logo: "/work/atc.png",
    details:
      "Developed custom WordPress websites, landing pages, and marketing funnels for clients. Implemented SEO-friendly structures, optimized performance, and collaborated with designers to translate brand visuals into functional web pages. Worked closely with marketing teams to support campaign-driven website features.",
  },
  {
    company: "Webedge",
    role: "WordPress Developer",
    duration: "Feb 2024 - Aug 2024",
    logo: "/work/atc.png",
    details:
      "Built and customized WordPress websites for various clients, focusing on clean UI implementation and consistent design systems. Handled site setups, theme modifications, plugin configurations, and general frontend improvements in collaboration with the digital solutions team.",
  },
  {
    company: "Links & Metrics",
    role: "Frontend / Marketing Website Developer",
    duration: "Contract",
    logo: "/work/atc.png",
    details:
      "Developed and maintained pages for a marketing and analytics website. Implemented UI updates, improved responsiveness, and supported the team in shaping the website into a more conversion-focused platform.",
  },
  // Add more as needed
];
