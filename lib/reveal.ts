"use client";

import { setupGsap } from "@/lib/gsap";

declare global {
  interface Window {
    __nomyReveal?: boolean;
  }
}

// Fades every .reveal-element in as its section scrolls into view.
// globals.css hides them from the first paint (html.js-reveal), so they must
// all be animated here: anything skipped would stay invisible. Grouping by
// section keeps the stagger the pages had before.
export function revealAll(root: HTMLElement) {
  const gsap = setupGsap();
  window.__nomyReveal = true;

  const groups = new Map<Element, HTMLElement[]>();
  root.querySelectorAll<HTMLElement>(".reveal-element").forEach((el) => {
    const trigger = el.closest(".section-block, .reveal-section") ?? el;
    const list = groups.get(trigger) ?? [];
    list.push(el);
    groups.set(trigger, list);
  });

  groups.forEach((els, trigger) => {
    gsap.fromTo(
      els,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.95,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: { trigger, start: "top 85%" }
      }
    );
  });
}
