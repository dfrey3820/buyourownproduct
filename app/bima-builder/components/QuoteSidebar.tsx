"use client";

import { C, fmt } from "../constants";
import { useBima } from "../BimaContext";

export default function QuoteSidebar() {
  const { si, pure, gross, monthly, score, lrTarget, page, goPage, showToast } = useBima();

  return (
    <div style={{ position: "sticky", top: 76, minWidth: 280 }}>
      <div style={{ background: C.ink, borderRadius: 16, padding: 24, boxShadow: "0 20px 60px rgba(26,18,8,.2)" }}>
        <div style={{ fontSize: 9, letterSpacing: 2.5, textTransform: "uppercase", color: "rgba(250,247,242,.3)", marginBottom: 16, fontFamily: "monospace" }}>
          Live Premium Estimate
        </div>
        <div style={{ textAlign: "center", padding: "16px 0 20px", borderBottom: "1px solid rgba(255,255,255,.08)", marginBottom: 18 }}>
          <div style={{ fontSize: 9, color: "rgba(250,247,242,.3)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>Annual Premium</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 38, fontWeight: 900, color: C.clayLight, lineHeight: 1 }}>KES {gross.toLocaleString()}</div>
          <div style={{ fontSize: 11, color: "rgba(250,247,242,.3)", marginTop: 4 }}>Family of 4 · Annual policy</div>
          <div style={{ fontFamily: "monospace", fontSize: 12, color: C.gold, marginTop: 6 }}>≈ KES {monthly.toLocaleString()} / month</div>
        </div>

        {(
          [
            ["Sum Insured", fmt(si), C.clayLight],
            ["IRA Levy (0.2%)", "KES " + Math.round(pure * 0.002)],
            ["PHF (0.25%)", "KES " + Math.round(pure * 0.0025)],
            ["Training Levy (0.2%)", "KES " + Math.round(pure * 0.002)],
            ["Loss Ratio Target", lrTarget + "%", "#6FCF97"],
          ] as [string, string, string?][]
        ).map(([k, v, vc]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: 12 }}>
            <span style={{ color: "rgba(250,247,242,.4)" }}>{k}</span>
            <span style={{ fontFamily: "monospace", fontWeight: 500, color: vc || "rgba(250,247,242,.8)" }}>{v}</span>
          </div>
        ))}

        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(250,247,242,.3)", marginBottom: 6 }}>
            <span>Coverage Score</span>
            <span style={{ color: "rgba(250,247,242,.7)" }}>{score} / 100</span>
          </div>
          <div style={{ height: 5, background: "rgba(255,255,255,.08)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: score + "%", background: `linear-gradient(90deg, ${C.clay}, ${C.gold})`, borderRadius: 3, transition: "width .5s" }} />
          </div>
        </div>

        <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 9 }}>
          <button
            onClick={() => goPage(page + 1)}
            style={{ background: C.clay, color: "white", border: "none", borderRadius: 10, padding: "11px 16px", fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            {page === 5 ? "Review & Launch →" : "Continue →"}
          </button>
          <button
            onClick={() => showToast("📄 Quote exported to PDF!")}
            style={{ background: "rgba(255,255,255,.06)", color: "rgba(250,247,242,.55)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 10, padding: "10px 16px", fontFamily: "inherit", fontSize: 12, cursor: "pointer" }}
          >
            Export Quote PDF
          </button>
        </div>
      </div>

      <div style={{ background: C.forestPale, border: `1px solid rgba(45,80,22,.15)`, borderRadius: 12, padding: 16, marginTop: 12 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.forest, marginBottom: 5 }}>🇰🇪 IRA Kenya Note</div>
        <div style={{ fontSize: 11, color: C.forestMid, lineHeight: 1.6 }}>
          All premiums must include IRA (0.2%), PHF (0.25%) & Training (0.2%) levies. Stamp duty KES 40 per policy.
        </div>
      </div>
    </div>
  );
}
