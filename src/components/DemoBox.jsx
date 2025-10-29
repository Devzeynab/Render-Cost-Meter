import React, { useEffect, useMemo, useState } from "react";
import { withRenderCost } from "../render-cost-meter";

function DemoBoxBase({ index }) {
  const [count, setCount] = useState(0);

  // Simulate some work
  const heavy = useMemo(() => {
    let x = 0;
    for (let i = 0; i < 5000 + index * 200; i++) {
      x += Math.sqrt(i) % 3.14159;
    }
    return x.toFixed(2);
  }, [index, count]);

  useEffect(() => {
    const id = setInterval(
      () => setCount((c) => (c + 1) % 1000),
      1200 + index * 250
    );
    return () => clearInterval(id);
  }, [index]);

  return (
    <div className="box">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <strong>Demo Box #{index + 1}</strong>
        <span className="muted">heavy: {heavy}</span>
      </div>
      <div className="muted">count: {count}</div>
    </div>
  );
}

export const DemoBox = withRenderCost(DemoBoxBase, { name: "DemoBox" });
