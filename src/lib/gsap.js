/*
 * Import GSAP from here — never from "gsap" directly — so every plugin is registered once
 * and every file shares the same ScrollTrigger:
 *
 *   import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** SplitText is only downloaded by pages with split headings or paragraphs */
export const loadSplitText = async () => {
  const { SplitText } = await import("gsap/SplitText");
  gsap.registerPlugin(SplitText);
  return SplitText;
};

export { gsap, ScrollTrigger, useGSAP };
