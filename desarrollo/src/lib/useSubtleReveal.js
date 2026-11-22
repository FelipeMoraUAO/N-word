import { useEffect } from "react";

export default function useSubtleReveal() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !window.IntersectionObserver) return;
    const animations = new Set();
    const visibleCards = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const isCard = entry.target.classList.contains("clue-card");
        if (!entry.isIntersecting) {
          if (isCard) visibleCards.delete(entry.target);
          continue;
        }
        if (isCard && visibleCards.has(entry.target)) continue;
        if (isCard) visibleCards.add(entry.target);
        else observer.unobserve(entry.target);
        if (preference.matches) continue;
        // Individual translate preserves the scrapbook cards' existing rotation.
        const frames = isCard ? [
          { opacity: 0.6, translate: "0 12px", rotate: "-1deg" },
          { opacity: 1, translate: "0 -2px", rotate: ".25deg", offset: 0.75 },
          { opacity: 1, translate: "0 0", rotate: "0deg" },
        ] : [
          { opacity: 0.15, translate: "0 7px" },
          { opacity: 1, translate: "0 0" },
        ];
        const animation = entry.target.animate(frames, {
          duration: isCard ? 900 : 700, easing: "cubic-bezier(.2,.65,.3,1)",
        });
        animations.add(animation);
        animation.addEventListener("finish", () => animations.delete(animation), { once: true });
      }
    }, { threshold: 0.12 });
    document.querySelectorAll(".section-heading, .section-intro, .clue-card, .board-caption, .extra-surprise, footer")
      .forEach((element) => observer.observe(element));
    const stop = () => {
      if (!preference.matches) return;
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
    preference.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", stop);
    };
  }, []);
}
