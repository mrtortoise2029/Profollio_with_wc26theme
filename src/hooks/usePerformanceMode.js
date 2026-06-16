import { useEffect, useState } from "react";

export function usePerformanceMode() {
  const [mode, setMode] = useState("full");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowMemory =
      typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    const update = () => {
      setMode(reduceMotion.matches || lowMemory || lowCores ? "lite" : "full");
    };

    update();
    reduceMotion.addEventListener("change", update);

    return () => reduceMotion.removeEventListener("change", update);
  }, []);

  return {
    isLite: mode === "lite",
    mode,
  };
}
