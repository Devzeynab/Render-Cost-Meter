import React from "react";
import { useRenderCost } from "./useRenderCost.js";
import { RenderCostLabel } from "./RenderCostLabel.jsx";

export function withRenderCost(Component, options = {}) {
  const { name, labelAlign = "right", labelStyle } = options;

  function Wrapped(props) {
    const durationMs = useRenderCost(
      name || Component.displayName || Component.name || "Component"
    );
    return (
      <>
        <Component {...props} />
        <RenderCostLabel
          ms={durationMs}
          align={labelAlign}
          style={labelStyle}
        />
      </>
    );
  }

  Wrapped.displayName = `withRenderCost(${
    Component.displayName || Component.name || "Component"
  })`;
  return Wrapped;
}
