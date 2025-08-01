import { useState, useEffect } from "react";

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Hook to get the current viewport width.
 *
 * @returns {number} The current viewport width.
 * @example
 * 
/*******  48f1191c-159c-4c98-903c-3daaa5b6db71  *******/ 
const useViewportWidth = (): number => {
  const [width, setWidth] = useState<number>(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = (): void => setWidth(window.innerWidth);

      // Set initial width
      setWidth(window.innerWidth);

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }

    return undefined;
  }, []);

  return width;
};

export default useViewportWidth;
