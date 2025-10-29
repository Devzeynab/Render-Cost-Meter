import React, { createContext, useContext, useMemo, useState } from "react";

const RenderCostContext = createContext({
  enabled: false,
  setEnabled: () => {},
});

export function RenderCostProvider({ children, defaultEnabled }) {
  const resolvedDefault = useMemo(() => {
    if (typeof defaultEnabled === "boolean") return defaultEnabled;
    if (typeof window !== "undefined") {
      const stored = window.localStorage?.getItem("renderCostEnabled");
      if (stored === "1") return true;
    }
    return false;
  }, [defaultEnabled]);

  const [enabled, setEnabled] = useState(resolvedDefault);

  const value = useMemo(() => ({ enabled, setEnabled }), [enabled]);

  return (
    <RenderCostContext.Provider value={value}>
      {children}
    </RenderCostContext.Provider>
  );
}

export function useRenderCostEnabled() {
  return useContext(RenderCostContext);
}
