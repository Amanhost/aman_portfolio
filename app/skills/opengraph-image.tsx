import { renderSocialImage } from "@/lib/og-image";

export const alt = "Skills and technologies of Aman Prakash";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSocialImage("Skills", "Skill Map", "React · Next.js · Node.js · OpenAI · Cloud");
}
