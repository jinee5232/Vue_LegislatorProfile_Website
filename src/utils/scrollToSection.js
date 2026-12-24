export function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const headerOffset = 90;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  window.scrollTo({
    top: section.getBoundingClientRect().top + window.scrollY - headerOffset,
    behavior: reduceMotion ? "auto" : "smooth",
  });
}
