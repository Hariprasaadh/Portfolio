import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const SCRAMBLE = "01<>/{}[]#$%";

// Decodes `el`'s text from random glyphs — an "AI terminal" feel.
const scramble = (el) => {
  const final = el.textContent;
  const state = { p: 0 };
  gsap.to(state, {
    p: 1,
    duration: 1.2,
    ease: "none",
    onUpdate: () => {
      const n = Math.floor(state.p * final.length);
      el.textContent =
        final.slice(0, n) +
        [...final.slice(n)].map((c) => (c === " " ? c : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0])).join("");
    },
    onComplete: () => (el.textContent = final),
  });
};

/** All GSAP motion for the page. Only touches elements framer-motion doesn't own. Call once content is mounted. */
export const useGsapEffects = (ready) => {
  useEffect(() => {
    if (!ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Inertial smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
    const lenis = new Lenis({ anchors: { offset: -75 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Scroll progress bar
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      // Hero: scramble tagline, float + parallax photo
      const tag = document.querySelector(".banner .tagline");
      if (tag) gsap.delayedCall(0.4, () => scramble(tag));
      gsap.to(".banner-img", { y: -14, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true });
      gsap.to(".banner-img-container", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: ".banner", start: "top top", end: "bottom top", scrub: true },
      });

      // Section titles: scramble once when scrolled into view
      gsap.utils.toArray("h2 .title-accent").forEach((el) =>
        ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => scramble(el) })
      );

      // Timeline spine draws itself as you scroll
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0, transformOrigin: "top" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".modern-timeline", start: "top 70%", end: "bottom 60%", scrub: 0.5 },
        }
      );

      // Skill chips pop in per card
      gsap.utils.toArray(".skills-tags").forEach((box) =>
        gsap.from(box.children, {
          opacity: 0,
          y: 14,
          scale: 0.8,
          stagger: 0.06,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: { trigger: box, start: "top 90%", once: true },
        })
      );

      // Cursor-tracking glow on cards
      const onMove = (e) => {
        const card = e.target.closest?.(".experience-card, .skill-card-v2");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      return () => window.removeEventListener("mousemove", onMove);
    });

    // Lazy sections change page height after mount.
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(t);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ctx.revert();
    };
  }, [ready]);
};
