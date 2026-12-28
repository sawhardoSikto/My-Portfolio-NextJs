"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reducedMotion.matches || target.matches(":focus-within")) continue;

        // Only animate on entry. Content remains visible without JavaScript.
        target.animate(
          [
            { opacity: 0, translate: "0 24px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 570,
            delay: Number(target.getAttribute("data-reveal")) || 0,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "backwards",
          },
        );
      }
    });

    document.querySelectorAll("main [data-reveal]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
