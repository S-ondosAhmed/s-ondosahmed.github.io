"use client";

export function Print() {
  return <button className="btn solid" onClick={() => window.print()}>Print or save PDF</button>;
}
