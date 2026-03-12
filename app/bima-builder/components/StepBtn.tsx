"use client";

import { C } from "../constants";
import { useBima } from "../BimaContext";

export default function StepBtn({ idx, label }: { idx: number; label: string }) {
  const { page, done, goPage } = useBima();
  const isActive = idx === page;
  const isDone = done.has(idx);

  return (
    <div
      onClick={() => goPage(idx)}
      style={{
        display: "flex", alignItems: "center", gap: 7, padding: "0 14px", height: 60,
        borderBottom: `3px solid ${isActive ? C.clay : "transparent"}`,
        cursor: "pointer", whiteSpace: "nowrap", fontSize: 12, fontWeight: 500,
        color: isActive ? C.clay : isDone ? C.forest : C.ink4, transition: "all .2s",
      }}
    >
      <div
        style={{
          width: 19, height: 19, borderRadius: "50%",
          background: isActive ? C.clay : isDone ? C.forest : C.sand,
          color: isActive || isDone ? "white" : C.ink4,
          fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}
      >
        {isDone ? "✓" : idx + 1}
      </div>
      {label}
    </div>
  );
}
