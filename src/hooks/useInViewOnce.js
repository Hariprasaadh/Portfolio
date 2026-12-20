import { useEffect, useState } from "react";

/** True once the element with `id` has entered the viewport; observer is then released. */
export const useInViewOnce = (id, threshold = 0.15) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "50px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, threshold]);

  return isVisible;
};
