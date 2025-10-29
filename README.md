# Render Cost Meter (Vite + React)

Measure and display per-component render duration using the Performance API.

## Run locally

```powershell
cd "Render Cost Meter"
npm install
npm run dev
```

Open the printed local URL. Flip the "Show render cost" toggle to display labels under each instrumented component.

## Using the utilities in other projects

Copy the `src/render-cost-meter` folder into your app and import from it:

```jsx
import {
  RenderCostProvider,
  RenderCostToggle,
  withRenderCost,
  useRenderCost,
  RenderCostLabel,
} from "./render-cost-meter";
```

Wrap once at the root:

```jsx
<RenderCostProvider>{/* your app */}</RenderCostProvider>
```

Instrument a component — HOC:

```jsx
const Tracked = withRenderCost(Card, { name: "Card" });
```

Or hook + label:

```jsx
const ms = useRenderCost("Card");
<RenderCostLabel ms={ms} />;
```

Notes:

- Toggle persists in localStorage (`renderCostEnabled`).
- Measurement occurs on every render using `useLayoutEffect`.
- Keep disabled in production environments.
