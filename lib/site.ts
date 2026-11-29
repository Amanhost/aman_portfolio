export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aman-prakash.vercel.app").replace(/\/$/, ""),
  name: "Aman Prakash",
  shortName: "Aman Prakash",
  title: "Aman Prakash | Frontend Developer | React Developer India",
  description:
    "Aman Prakash is a Frontend Developer specializing in React, JavaScript, Vite, and modern UI development. Explore projects, portfolio, and technical expertise.",
  ogDescription:
    "Frontend Developer specializing in React and modern web applications.",
  jobTitle: "Software Engineer",
  email: "amanprakash1639@gmail.com",
  phone: "+918303299351",
  phoneDisplay: "+(91) 8303299351",
  location: "Jaunpur, India",
  locality: "Jaunpur",
  country: "IN",
  profileImage: "/images/aman-prakash-profile.png",
  resumePdf: "/resume/AmanPrakashResume.pdf",
  themeColor: "#070A11",
  keywords: [
    "Aman Prakash",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "AI Software Engineer",
    "JavaScript",
    "Software Engineer India",
    "Portfolio",
  ],
  sameAs: [
    "https://www.linkedin.com/in/im-aman-prakash",
    "https://github.com/Amanhost",
    "https://www.instagram.com/prakash_aman_007",
  ],
  whatsappNumber: "918739071486",
} as const;

export const absoluteUrl = (path = "/") =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
