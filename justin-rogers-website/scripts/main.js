// Reveal content once as it enters the viewport.
// Visitors who prefer reduced motion see the content without animation.

(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("enter-frame");
        entry.target.addEventListener(
          "animationend",
          () => entry.target.classList.remove("enter-frame"),
          { once: true },
        );
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0, rootMargin: "0px 0px 24px 0px" },
  );
  document
    .querySelectorAll(
      ".hero-grid > div > h1, .personal-name, .proof > div, .section-heading > div, .job-meta, .job-detail > h4, .text-bubble, .achievement-bubble, .skills-grid > article > h3, .about-grid > div > h2, .education > div, .contact > h2",
    )
    .forEach((element) => observer.observe(element));
  motion.addEventListener("change", (event) => {
    if (!event.matches) return;
    observer.disconnect();
    document
      .querySelectorAll(".enter-frame")
      .forEach((element) => element.classList.remove("enter-frame"));
  });
})();
