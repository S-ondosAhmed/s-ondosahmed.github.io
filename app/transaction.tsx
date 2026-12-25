"use client";
import { useState } from "react";
export function Transaction() {
  const [coins, set] = useState<number[]>([]);
  const total = coins.reduce((a, b) => a + b, 0);
  const vend = total >= 3;
  return (
    <div className="transaction">
      <div className="flex flex-wrap gap-3">
        {[1, 2].map((n) => (
          <button
            className="btn"
            key={n}
            disabled={vend}
            onClick={() => set([...coins, n])}
          >
            +{n} credit{n > 1 ? "s" : ""}
          </button>
        ))}
        <button className="btn" onClick={() => set([])}>
          Reset
        </button>
      </div>
      <p aria-live="polite">
        State · <b>{vend ? "Dispense" : total ? "Collect" : "Idle"}</b> —{" "}
        {total} / 3 credits · Change {Math.max(total - 3, 0)}
      </p>
      <ol>
        {coins.map((n, i) => (
          <li key={i}>
            Clock {i + 1} · Accepted {n} {n === 1 ? "credit" : "credits"}
            {vend && i === coins.length - 1 ? " → Dispense soda" : ""}
          </li>
        ))}
      </ol>
    </div>
  );
}
