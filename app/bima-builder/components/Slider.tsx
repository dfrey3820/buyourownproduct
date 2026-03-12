"use client";

import { C } from "../constants";

export default function Slider({
  min, max, step, value, onChange, leftLabel, rightLabel,
}: {
  min: number; max: number; step: number; value: number;
  onChange: (v: number) => void; leftLabel: string; rightLabel: string;
}) {
  return (
    <div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(+e.target.value)}
        style={{ width: "100%", accentColor: C.clay, cursor: "pointer" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.ink4, fontFamily: "monospace", marginTop: 4 }}>
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}
