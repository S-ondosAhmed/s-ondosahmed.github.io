"use client";
import { useState } from "react";
export function Transaction() {
  const [coins, set] = useState<number[]>([]);
  const total = coins.reduce((a, b) => a + b, 0);
  const vend = total >= 3;
  const state = vend ? 2 : total ? 1 : 0;
  return (
    <div className="transaction" id="transaction">
      <svg viewBox="0 0 420 148" aria-hidden="true" className="states">
        <defs>
          <marker
            id="tip"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0 0L6 3L0 6Z" fill="#705285" />
          </marker>
        </defs>
        <g stroke="#705285" strokeWidth="2" fill="none" markerEnd="url(#tip)">
          <path d="M112 74H153" />
          <path d="M266 74H307" />
          <path d="M182 51C165 5 255 5 238 51" />
          <path d="M362 97V130H58V97" />
        </g>
        <g textAnchor="middle" fontSize="17" fill="#382b45">
          <text x="210" y="42">
            &lt; 3
          </text>
          <text x="286" y="61">
            ≥ 3
          </text>
          <rect x="174" y="117" width="72" height="26" fill="white" />
          <text x="210" y="136">
            Reset
          </text>
          {["Idle", "Collect", "Dispense"].map((name, i) => (
            <g key={name} data-active={state === i}>
              <rect
                x={3 + i * 152}
                y="52"
                width="110"
                height="44"
                rx="12"
                stroke="#65477b"
                fill={state === i ? "#49305e" : "#eee8f5"}
              />
              <text
                x={58 + i * 152}
                y="80"
                fill={state === i ? "white" : "#382b45"}
              >
                {name}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className="mb-3">
        Price · 3 credits. Add one coin per clock cycle.
      </div>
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
