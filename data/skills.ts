import type { ProficiencyStat, SkillCategory, SkillOverview } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      { name: "JavaScript", proficiency: 95 },
      { name: "React.js", proficiency: 95 },
      { name: "Next.js", proficiency: 95 },
      { name: "Redux", proficiency: 95 },
      { name: "MUI Core", proficiency: 82 },
      { name: "Carbon Design System", proficiency: 80 },
      { name: "Styled Component", proficiency: 85 },
    ],
  },
  {
    title: "Performance Optimization",
    skills: [
      { name: "Server Components (Next 13+)", proficiency: 85 },
      { name: "SSR / SSG / ISR", proficiency: 85 },
      { name: "memo, useCallback, virtualization", proficiency: 95 },
    ],
  },
  {
    title: "AI & Intelligence Layer",
    skills: [
      {
        name: "OpenAI APIs (GPT-4 / GPT-4o), Function Calling",
        proficiency: 92,
      },
      { name: "Prompt Engineering & System Design", proficiency: 95 },
      { name: "Token Management & Cost Optimization", proficiency: 88 },
      { name: "Cursor AI – AI-assisted Development", proficiency: 95 },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", proficiency: 80 },
      { name: "Microsoft SQL Server", proficiency: 85 },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Git", proficiency: 95 },
      { name: "Postman", proficiency: 90 },
      { name: "Azure DevOps", proficiency: 82 },
      { name: "Dockerfile", proficiency: 90 },
      { name: "Docker, CI/CD Pipeline", proficiency: 80 },
      { name: "SonarQube (Code Quality)", proficiency: 85 },
    ],
  },
];

export const skillsOverview: SkillOverview[] = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5, CSS3, JavaScript (ES6+)",
      "React.js, Next.js, Vue.js",
      "Tailwind CSS, SASS, Styled Components",
      "Redux, Context API, React Query",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "Node.js, Express.js, NestJS",
      "Python, Django, Flask",
      "RESTful APIs, GraphQL",
      "SQL, MongoDB, Redis",
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      "Git, GitHub, GitLab",
      "Docker, Kubernetes",
      "AWS, Google Cloud, Azure",
      "CI/CD, Jenkins, GitHub Actions",
    ],
  },
];

export const proficiencyData: ProficiencyStat[] = [
  { label: "Frontend Development", value: "95%" },
  { label: "Backend Development", value: "90%" },
  { label: "DevOps", value: "85%" },
  { label: "Problem Solving", value: "92%" },
];
