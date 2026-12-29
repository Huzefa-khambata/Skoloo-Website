/** False for visitors whose device asks for less movement. They get the still page. */
export const canMove =
  typeof window !== "undefined" &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs once, when enough of the element is on screen. Returns a function that stops waiting. */
export const onSeen = (element, run, threshold = 0.35) => {
  if (!canMove) return () => {};
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      run();
    },
    { threshold },
  );
  observer.observe(element);
  return () => observer.disconnect();
};

/**
 * Calls run(part) while the page scrolls, up and down. Part goes from 0 to 1 while the element
 * stays pinned, or while it crosses the screen when it is not taller than the screen.
 */
export const onScrollPart = (element, run) => {
  if (!canMove) return () => {};
  let frame;
  const measure = () => {
    const { top, height } = element.getBoundingClientRect();
    const travel = height - window.innerHeight;
    const part =
      travel > 0 ? -top / travel : (window.innerHeight - top) / (window.innerHeight + height);
    run(Math.min(Math.max(part, 0), 1));
  };
  const follow = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(measure);
  };
  window.addEventListener("scroll", follow, { passive: true });
  window.addEventListener("resize", follow);
  follow();
  return () => {
    window.removeEventListener("scroll", follow);
    window.removeEventListener("resize", follow);
    cancelAnimationFrame(frame);
  };
};
