import type { Experience } from "@/types";

export const CAREER_START = { year: 2021, month: 5 };

export const experiences: Experience[] = [
  {
    slug: "uvation",
    role: "Software Engineer",
    company: "Uvation India Pvt Ltd.",
    location: "Delhi",
    start: "2024-01",
    end: null,
    time: "01/2024 – Present",
    highlight: "Leading USP Project with full ownership of Uvation Service Platform",
    details: [
      "Leading USP Project with full ownership of Uvation Service Platform",
      "Worked on RBAC, Veeam Backup service integration",
      "Integrated different services including local system backup agents",
      "Created backup jobs for different workstations with various policies",
    ],
    technologies: ["RBAC", "Veeam Backup", "Service integration"],
    relatedProjects: ["uvation-service-platform"],
  },
  {
    slug: "synoriq",
    role: "Associate Software Engineer 3",
    company: "SYNORIQ R&D Pvt Ltd.",
    location: "Jaipur",
    start: "2022-01",
    end: "2024-01",
    time: "01/2022 – 01/2024",
    highlight: "Developed 3 NBFC and 1 Banking software using React JS, Redux, and JavaScript",
    details: [
      "Complete ownership for multiple React projects",
      "Responsive web pages with optimized, lean code",
      "Developed 3 NBFC and 1 Banking software using React JS, Redux, and JavaScript",
      "Participated in bi-weekly usability testing cycles",
    ],
    technologies: ["React JS", "Redux", "JavaScript"],
  },
  {
    slug: "softpro",
    role: "Software Developer Intern",
    company: "SOFTPRO INDIA COMPUTER TECHNOLOGY Pvt Ltd.",
    location: "Lucknow",
    start: "2021-05",
    end: "2021-12",
    time: "05/2021 – 12/2021",
    highlight: "Improved user engagement by 40% through UI/UX enhancements",
    details: [
      "Built responsive web applications using React and Vue.js",
      "Improved user engagement by 40% through UI/UX enhancements",
      "Collaborated with design team to implement pixel-perfect designs",
    ],
    technologies: ["React", "Vue.js", "UI/UX"],
  },
];

export const currentRole = experiences[0];

/** Whole years since the first role, based on the build year. */
export function yearsOfExperience(): number {
  const buildYear = Number(process.env.NEXT_PUBLIC_BUILD_YEAR) || CAREER_START.year;
  return Math.max(buildYear - CAREER_START.year, 1);
}
