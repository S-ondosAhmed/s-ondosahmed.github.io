"use client";

import {Printer} from "lucide-react";
export function Print() {
  return <button className="btn" onClick={() => window.print()}><Printer/>Print or save PDF</button>;
}
