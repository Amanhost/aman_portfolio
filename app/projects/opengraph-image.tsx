import { renderSocialImage } from "@/lib/og-image";

export const alt = "Projects by Aman Prakash";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSocialImage("Projects", "Selected Work", "Aman Prakash · Case studies");
}
