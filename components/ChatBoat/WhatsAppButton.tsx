import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/lib/site";

const message =
  "Hello Aman, I reviewed your portfolio and would like to discuss a potential role / opportunity with you.";

const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Sits directly above the AI assistant toggle so the two floating actions never overlap. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-300/20 bg-ink-800/90 text-emerald-300 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] backdrop-blur-md transition-[transform,color,border-color] duration-300 hover:scale-105 hover:border-emerald-300/50 hover:text-white"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
      <span
        className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-ink-800/95 px-3 py-2 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        Chat on WhatsApp
      </span>
    </a>
  );
}
