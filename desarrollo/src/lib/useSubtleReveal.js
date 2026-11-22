import { useEffect } from "react";

const revealTargets = [
  ".site-header",
  ".hero > *",
  ".countdown",
  ".countdown-message",
  ".investigation > .section-heading",
  ".investigation > .section-intro",
  ".clue-card",
  ".board-caption",
  ".daily-roulette > *",
  ".rewards-section > *",
  ".extra-surprise",
  ".surprise-paper > *",
  ".invitation-artwork",
  ".invitation-letter > *",
  ".invitation-answers",
  ".invitation-accepted",
  ".reward-receipt > *",
  "footer",
].join(",");

export default function useSubtleReveal() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !window.IntersectionObserver) return;

    const observed = new WeakSet();
    const animations = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const animation = entry.target.animate([
          { opacity: 0, translate: "0 10px" },
          { opacity: 1, translate: "0 0" },
        ], { duration: 620, easing: "cubic-bezier(.2,.65,.3,1)" });
        animations.add(animation);
        animation.addEventListener("finish", () => animations.delete(animation), { once: true });
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });

    function observeTree(node) {
      if (!(node instanceof Element)) return;
      if (node.matches(revealTargets) && !observed.has(node)) {
        observed.add(node);
        observer.observe(node);
      }
      node.querySelectorAll(revealTargets).forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        observer.observe(element);
      });
    }

    observeTree(document.body);
    const mutations = new MutationObserver((records) => {
      for (const record of records) record.addedNodes.forEach(observeTree);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);
}
