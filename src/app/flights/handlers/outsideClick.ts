import { useEffect, RefObject } from "react";

/**
 * Hook that calls the given function when a click is detected outside of the element ref'd by the given ref.
 * @param {RefObject<HTMLElement | null>} ref The ref to the element to watch for outside clicks.
 * @param {() => void} fn The function to call when an outside click is detected.
 * @returns {void}
 */
export const useOutsideClick = (ref: RefObject<HTMLElement | null>, fn: () => void) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        fn();
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [ref, fn]);
};