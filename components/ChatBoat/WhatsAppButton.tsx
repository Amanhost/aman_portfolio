import { BsChatText } from "react-icons/bs";
import { siteConfig } from "@/lib/site";

const message =
  "Hello Aman, I reviewed your portfolio and would like to discuss a potential role / opportunity with you.";

const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 text-white p-4 rounded-full shadow-2xl bg-emerald-500 transition-all hover:scale-110 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      <BsChatText size={28} aria-hidden="true" />
      <span
        className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none"
        aria-hidden="true"
      >
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
