const root = document.documentElement;
const motionToggle = document.querySelector("[data-motion-toggle]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMotionPaused(paused) {
  root.classList.toggle("motion-paused", paused);
  if (motionToggle) {
    motionToggle.setAttribute("aria-pressed", String(paused));
    motionToggle.textContent = `Motion: ${paused ? "off" : "on"}`;
    motionToggle.disabled = reducedMotion.matches;
  }
}

function initScrollReveal() {
  const revealItems = document.querySelectorAll("[data-reveal]");

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    return;
  }

  root.classList.add("motion-ready");

  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    }
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  });

  revealItems.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
    observer.observe(item);
  });
}

export function initMotion() {
  setMotionPaused(reducedMotion.matches);
  initScrollReveal();

  motionToggle?.addEventListener("click", () => {
    setMotionPaused(!root.classList.contains("motion-paused"));
  });

  reducedMotion.addEventListener("change", (event) => {
    setMotionPaused(event.matches);
  });
}
