"use client";

import dynamic from "next/dynamic";

// Browser-only overlays: neither has meaningful server HTML, so they load after hydration.
const ClickSpark = dynamic(() => import("@/components/ui/effects/ClickSpark"), { ssr: false });
const AIAssistant = dynamic(() => import("@/components/AIAssistant/AIAssistant"), { ssr: false });

export function ClickSparkOverlay() {
  return <ClickSpark />;
}

export function AIAssistantOverlay() {
  return <AIAssistant />;
}
