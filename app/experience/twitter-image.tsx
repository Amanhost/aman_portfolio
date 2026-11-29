import { renderSocialImage } from "@/lib/og-image";

export const alt = "Professional experience of Aman Prakash";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSocialImage("Experience");
}
