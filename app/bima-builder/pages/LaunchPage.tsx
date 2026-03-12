"use client";

import { PRODUCTS, C, fmt } from "../constants";
import { useBima } from "../BimaContext";
import InnerLayout from "../components/InnerLayout";

export default function LaunchPage() {
  const {
    product, ip, op, dental, mat, copay, deduct, riskMult, lrTarget,
    gross, si, activeAddons, distChannels, toast, goPage, showToast,
  } = useBima();

  return (
    <InnerLayout sidebar={false}>
      {/* Hero summary */}
      <div style={{ background: C.ink, borderRadius: 20, padding: "44px 48px", marginBottom: 24, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 260, height: 260, background: `radial-gradient(circle, rgba(196,98,45,.12), transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: C.clayLight, marginBottom: 14 }}>Product Summary · Ready to File</div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 34, fontWeight: 900, color: C.cream, letterSpacing: -0.5, marginBottom: 8 }}>AfyaKwanza Comprehensive</div>
        <div style={{ fontSize: 14, color: "rgba(250,247,242,.4)", fontWeight: 300, marginBottom: 32 }}>Family Health Insurance · Annual Policy · Kenya</div>
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
          {([
            ["KES " + gross.toLocaleString(), "Annual Premium"],
            ["KES " + (si / 1e6).toFixed(2) + "M", "Sum Insured"],
            ["72%", "Loss Ratio Target"],
            ["85%", "IRA Readiness"],
            ["47", "Counties"],
          ] as [string, string][]).map(([v, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 800, color: C.clayLight }}>{v}</div>
              <div style={{ fontSize: 10, color: "rgba(250,247,242,.3)", textTransform: "uppercase", letterSpacing: 1, marginTop: 3 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 22 }}>
        {([
          ["Core Coverage", [["Inpatient", fmt(ip)], ["Outpatient", fmt(op)], ["Dental & Optical", fmt(dental)], ["Maternity", fmt(mat)], ["Optional Riders", activeAddons.length ? activeAddons.join(", ") : "None selected"]]],
          ["Pricing", [["Product Type", PRODUCTS.find((p) => p.id === product)?.name || "Health Insurance"], ["Risk Profile", (["Low (1.0×)", "Medium (1.25×)", "High (1.65×)"] as string[])[[1.0, 1.25, 1.65].indexOf(riskMult)] || "Medium"], ["Co-payment", copay + "% outpatient"], ["Deductible", fmt(deduct)], ["Loss Ratio", lrTarget + "%"]]],
          ["Underwriting", [["Entry Age", "0 – 65 years"], ["Waiting Period", "60 days (general)"], ["Pre-existing", "12-month exclusion"], ["Medical Exam", "Age-banded (45+)"], ["Settlement", "7 working days"]]],
          ["Distribution", [["Active Channels", Object.entries(distChannels).filter(([, v]) => v).length + " selected"], ["M-Pesa STK", "Active"], ["USSD Code", "*384# Active"], ["Commission", "12%"], ["Digital Discount", "5%"]]],
        ] as [string, [string, string][]][]).map(([title, rows]) => (
          <div key={title} style={{ background: "white", border: `1px solid ${C.sand}`, borderRadius: 14, padding: 20 }}>
            <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: C.ink4, marginBottom: 12, paddingBottom: 9, borderBottom: `1px solid ${C.creamDark}` }}>{title}</div>
            {rows.map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${C.creamDark}` }}>
                <span style={{ fontSize: 12, color: C.ink3 }}>{k}</span>
                <span style={{ fontFamily: "monospace", fontSize: 12, color: C.clay, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ background: `linear-gradient(135deg, ${C.clay}, ${C.clayDark})`, borderRadius: 18, padding: "36px 40px", textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 800, color: "white", marginBottom: 10 }}>🚀 Your product is ready to launch</div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,.6)", marginBottom: 28, fontWeight: 300 }}>Submit to IRA for regulatory approval or download your complete filing pack.</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          {([
            ["Submit to IRA for Approval", true],
            ["⬇ Download IRA Pack", false],
            ["Email to Actuary", false],
            ["+ Build Another", false],
          ] as [string, boolean][]).map(([label, primary]) => (
            <button
              key={label}
              onClick={() => {
                if (label.includes("Another")) goPage(0);
                else showToast("✅ " + label + " — done!");
              }}
              style={{
                background: primary ? "white" : "transparent",
                color: primary ? C.clayDark : "rgba(255,255,255,.75)",
                border: `1.5px solid ${primary ? "transparent" : "rgba(255,255,255,.3)"}`,
                borderRadius: 10, padding: "12px 24px", fontSize: 13,
                fontWeight: primary ? 700 : 500, cursor: "pointer", fontFamily: "inherit",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
        {([
          ["📋", "Policy Schedule", "Personalised member PDF"],
          ["🔌", "API Integration", "REST API keys & webhooks"],
          ["📊", "Analytics Dashboard", "Claims & enrolment data"],
          ["🤝", "Broker Portal", "Agent onboarding & commissions"],
        ] as [string, string, string][]).map(([ico, name, desc]) => (
          <div key={name} onClick={() => showToast("🔗 " + name + " — opening...")} style={{ background: "white", border: `1px solid ${C.sand}`, borderRadius: 14, padding: 20, textAlign: "center", cursor: "pointer", transition: "all .2s" }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>{ico}</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{name}</div>
            <div style={{ fontSize: 11, color: C.ink4, fontWeight: 300 }}>{desc}</div>
          </div>
        ))}
      </div>

      {toast && (
        <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 999, background: C.ink, color: C.cream, borderLeft: `4px solid ${C.clay}`, borderRadius: 10, padding: "14px 20px", fontSize: 13, boxShadow: "0 20px 60px rgba(0,0,0,.3)" }}>
          {toast}
        </div>
      )}
    </InnerLayout>
  );
}
