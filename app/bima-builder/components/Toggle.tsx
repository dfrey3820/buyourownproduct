"use client";

import { C } from "../constants";

export default function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 40, height: 22, borderRadius: 11, background: checked ? C.clay : C.sand,
        cursor: "pointer", position: "relative", flexShrink: 0, transition: "background .2s",
      }}
    >
      <div
        style={{
          position: "absolute", top: 3, left: checked ? 21 : 3,
          width: 16, height: 16, borderRadius: "50%", background: "white",
          transition: "left .2s", boxShadow: "0 1px 4px rgba(0,0,0,.2)",
        }}
      />
    </div>
  );
}
