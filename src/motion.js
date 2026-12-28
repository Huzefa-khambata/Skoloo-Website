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
