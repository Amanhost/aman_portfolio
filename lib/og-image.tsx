import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

const profileData = await readFile(
  join(process.cwd(), "public", siteConfig.profileImage),
  "base64",
);
const profileSrc = `data:image/png;base64,${profileData}`;

export function renderSocialImage(
  eyebrow: string,
  headline: string = siteConfig.name,
  subline = "Frontend Developer · AI Software Engineer",
) {
  const headlineSize = headline.length > 26 ? 60 : headline.length > 16 ? 72 : 88;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 88px",
          background:
            "radial-gradient(circle at 15% 20%, rgba(16,185,129,0.28), transparent 45%), radial-gradient(circle at 85% 85%, rgba(6,182,212,0.22), transparent 45%), #0b0f19",
          color: "#e5e7eb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#34d399",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: headlineSize,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            {headline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 34,
              fontWeight: 600,
              backgroundImage: "linear-gradient(90deg, #34d399, #2dd4bf, #22d3ee)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {subline}
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 26, color: "#a3a3a3" }}>
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 360,
            height: 400,
            borderRadius: 32,
            overflow: "hidden",
            border: "4px solid rgba(16,185,129,0.45)",
            boxShadow: "0 0 60px rgba(16,185,129,0.35)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profileSrc}
            alt=""
            width={360}
            height={400}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
