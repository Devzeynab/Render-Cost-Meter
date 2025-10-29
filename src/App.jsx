import React from "react";
import { RenderCostProvider, RenderCostToggle } from "./render-cost-meter";
import { DemoBox } from "./components/DemoBox.jsx";

export default function App() {
  return (
    <RenderCostProvider>
      <div className="container">
        <h1 style={{ marginTop: 4, marginBottom: 8 }}>
          Render Cost Meter <span className="accent">(Vite + React)</span>
        </h1>
        <div className="panel">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div className="muted">
              Toggle to show/hide per-component render durations.
            </div>
            <RenderCostToggle />
          </div>
        </div>

        <div style={{ height: 16 }} />

        <div className="grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <DemoBox key={i} index={i} />
          ))}
        </div>
      </div>
    </RenderCostProvider>
  );
}
