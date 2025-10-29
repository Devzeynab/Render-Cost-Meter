import React from "react";
import { useRenderCostEnabled } from "./RenderCostProvider.jsx";

export function RenderCostLabel({ ms, align = "right", style }) {
  const { enabled } = useRenderCostEnabled();
  if (!enabled || ms == null) return null;

  const formatted =
    ms < 1 ? `${(ms * 1000).toFixed(0)}µs` : `${ms.toFixed(1)}ms`;

  const base = {
    fontFamily:
      "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial",
    fontSize: 11,
    lineHeight: "14px",
    color: "#cbd5e1",
    background: "rgba(2, 6, 23, 0.8)",
    border: "1px solid rgba(148, 163, 184, 0.4)",
    borderRadius: 4,
    padding: "1px 6px",
    display: "inline-block",
    marginTop: 6,
    userSelect: "none",
  };

  const alignStyle =
    align === "left"
      ? { justifyContent: "flex-start" }
      : align === "center"
      ? { justifyContent: "center" }
      : { justifyContent: "flex-end" };

  return (
    <div style={{ display: "flex", ...alignStyle }}>
      <span style={{ ...base, ...style }}>Render: {formatted}</span>
    </div>
  );
}
