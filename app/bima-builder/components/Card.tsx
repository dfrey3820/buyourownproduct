import { type ReactNode } from "react";
import { C } from "../constants";

export function Card({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        background: "white", border: `1px solid ${C.sand}`, borderRadius: 16,
        padding: 24, marginBottom: 18, boxShadow: "0 2px 10px rgba(26,18,8,.07)", ...style,
      }}
    >
      {children}
    </div>
  );
}

export function CardHead({ icon, iconBg, title, sub }: { icon: string; iconBg?: string; title: string; sub?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, paddingBottom: 14, borderBottom: `1px solid ${C.creamDark}` }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: iconBg || C.clayPale, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 700 }}>{title}</div>
        {sub && <div style={{ fontSize: 11, color: C.ink4, marginTop: 1 }}>{sub}</div>}
      </div>
    </div>
  );
}
