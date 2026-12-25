export function initNavigation() {
  const sections = ["work", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter((section) => section instanceof HTMLElement);
  const links = document.querySelectorAll('.site-header nav a[href^="#"]');

  if (!("IntersectionObserver" in window) || sections.length === 0) {
    return;
  }

  const linkBySection = new Map(
    Array.from(links, (link) => [link.getAttribute("href")?.slice(1), link]),
  );

  const observer = new IntersectionObserver((entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

    if (!visibleSection) {
      return;
    }

    for (const link of links) {
      link.removeAttribute("aria-current");
    }

    linkBySection.get(visibleSection.target.id)?.setAttribute("aria-current", "location");
  }, {
    rootMargin: "-20% 0px -60% 0px",
    threshold: [0, 0.25, 0.5, 0.75, 1],
  });

  sections.forEach((section) => observer.observe(section));
}
