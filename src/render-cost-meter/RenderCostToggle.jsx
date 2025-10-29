import React, { useCallback } from "react";
import { useRenderCostEnabled } from "./RenderCostProvider.jsx";

export function RenderCostToggle({ label = "Show render cost" }) {
  const { enabled, setEnabled } = useRenderCostEnabled();
  const onChange = useCallback(
    (e) => {
      const next = !!e.target.checked;
      setEnabled(next);
      try {
        window.localStorage?.setItem("renderCostEnabled", next ? "1" : "0");
      } catch {}
    },
    [setEnabled]
  );

  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <input type="checkbox" checked={!!enabled} onChange={onChange} />
      <span style={{ fontSize: 13 }}>{label}</span>
    </label>
  );
}
