import { useLayoutEffect, useRef, useState } from "react";
import { useRenderCostEnabled } from "./RenderCostProvider.jsx";

// Measures render-to-commit duration on every render when enabled
export function useRenderCost(name) {
  const { enabled } = useRenderCostEnabled();
  const startRef = useRef(0);
  const [ms, setMs] = useState(null);

  if (enabled && typeof performance !== "undefined") {
    startRef.current = performance.now();
  }

  useLayoutEffect(() => {
    if (!enabled || typeof performance === "undefined") return;
    const end = performance.now();
    const duration = end - startRef.current;
    setMs(duration);
  });

  return ms;
}
