import { renderSocialImage } from "@/lib/og-image";

export const alt = "Resume of Aman Prakash — Frontend Developer and AI Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSocialImage("Resume");
}
