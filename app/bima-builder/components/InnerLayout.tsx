"use client";

import { type ReactNode } from "react";
import { STEPS, C, navStyles } from "../constants";
import { useBima } from "../BimaContext";
import StepBtn from "./StepBtn";
import QuoteSidebar from "./QuoteSidebar";
import Toast from "./Toast";

export default function InnerLayout({ children, sidebar = true }: { children: ReactNode; sidebar?: boolean }) {
  const { page, gross, toast, goPage } = useBima();

  return (
    <div style={navStyles.app}>
      <nav style={navStyles.nav}>
        <div style={navStyles.logo}>
          <div style={navStyles.logoMark}>🛡</div>BimaBuilder
        </div>
        <div style={navStyles.steps}>
          {STEPS.map((s, i) => (
            <StepBtn key={i} idx={i} label={s} />
          ))}
        </div>
        <div style={navStyles.prem}>KES {(gross / 1000).toFixed(0)}K / yr</div>
      </nav>

      {/* Progress bar */}
      <div style={{ height: 3, background: C.sand }}>
        <div style={{ height: "100%", width: (page / 6) * 100 + "%", background: `linear-gradient(90deg, ${C.clay}, ${C.gold})`, transition: "width .5s" }} />
      </div>

      <div
        style={{
          maxWidth: 1100, margin: "0 auto", padding: "36px 24px 72px",
          display: "grid", gridTemplateColumns: sidebar ? "1fr 300px" : "1fr", gap: 24, alignItems: "start",
        }}
      >
        <div>{children}</div>
        {sidebar && <QuoteSidebar />}
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 40px", display: "flex", justifyContent: "space-between" }}>
        <button
          onClick={() => goPage(page - 1)}
          style={{ background: C.creamDark, color: C.ink2, border: `1px solid ${C.sand}`, borderRadius: 10, padding: "11px 22px", fontSize: 13, cursor: "pointer", fontFamily: "inherit", fontWeight: 500 }}
        >
          ← Back
        </button>
        <button
          onClick={() => goPage(page + 1)}
          style={{ background: C.clay, color: "white", border: "none", borderRadius: 10, padding: "11px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
        >
          {page === 6 ? "🚀 Go Live" : "Continue →"}
        </button>
      </div>

      {toast && <Toast msg={toast} />}
    </div>
  );
}
