import type { Metadata } from "next";
import Resume from "@/components/Resume/Resume";
import JsonLd from "@/components/seo/JsonLd";
import { resumeGraph } from "@/lib/structured-data";

const description = "View and download the resume of Aman Prakash, Software Engineer.";

export const metadata: Metadata = {
  title: "Resume",
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "profile",
    url: "/resume",
    siteName: "Aman Prakash",
    title: "Resume | Aman Prakash",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Aman Prakash",
    description,
  },
};

export default function ResumePage() {
  return (
    <>
      <JsonLd data={resumeGraph} />
      <Resume />
    </>
  );
}
