"use client";

import { C } from "../constants";
import InnerLayout from "../components/InnerLayout";
import PageHead from "../components/PageHead";
import { Card, CardHead } from "../components/Card";
import Toggle from "../components/Toggle";

export default function UnderwritingPage() {
  return (
    <InnerLayout>
      <PageHead step="04" title="Underwriting Rules" sub="Define acceptance criteria, medical requirements, and decline rules" />

      <Card>
        <CardHead icon="👤" iconBg={C.clayPale} title="Entry Age & Eligibility" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {([
            ["Min Entry Age", "0", "0 = newborns from birth"],
            ["Max Entry Age", "65", "New members up to this age"],
            ["Renewal Age Limit", "75", "Policy won't renew beyond"],
            ["Min Group Size", "5", "For group/corporate schemes"],
          ] as [string, string, string][]).map(([l, v, h]) => (
            <div key={l}>
              <label style={{ display: "block", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: C.ink3, marginBottom: 6 }}>{l}</label>
              <input type="number" defaultValue={v} style={{ width: "100%", padding: "10px 13px", background: C.cream, border: `1.5px solid ${C.sand}`, borderRadius: 9, fontSize: 13, fontFamily: "monospace", color: C.ink, outline: "none" }} />
              <div style={{ fontSize: 10, color: C.ink4, marginTop: 4 }}>{h}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHead icon="🩻" iconBg={C.skyPale} title="Medical Requirements by Age" />
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              {["Age Group", "Requirement", "Tests", "BMI Limit"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", background: C.cream, borderBottom: `2px solid ${C.sand}`, fontFamily: "monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: C.ink4 }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {([
              ["0–45 yrs", "Proposal form only", "None required", "< 40", false],
              ["46–55 yrs", "Non-medical declaration", "BP, fasting glucose", "< 38", false],
              ["56–65 yrs", "Full medical exam", "FBC, lipids, ECG", "< 35", false],
              ["66+ yrs", "Full medical + report", "All + renal, liver, HIV", "UW decision", true],
            ] as [string, string, string, string, boolean][]).map(([a, r, t, b, warn]) => (
              <tr key={a} style={{ borderBottom: `1px solid ${C.creamDark}` }}>
                <td style={{ padding: "9px 12px" }}>{a}</td>
                <td style={{ padding: "9px 12px", color: C.ink2 }}>{r}</td>
                <td style={{ padding: "9px 12px", color: C.ink3 }}>{t}</td>
                <td style={{ padding: "9px 12px", fontFamily: "monospace", fontWeight: 600, color: warn ? C.danger : C.clay }}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <CardHead icon="🚫" iconBg={C.clayPale} title="Auto Decline & Loading Rules" />
        {([
          ["Decline: Active malignancy (last 5 years)", "Active cancer or chemo in last 5 years", true],
          ["Decline: End-stage Renal Disease", "Dialysis-dependent or awaiting transplant", true],
          ["Endorse: Pre-existing conditions", "Apply specific exclusions rather than decline", true],
          ["Loading: BMI > 35 kg/m²", "+15% premium loading for high BMI applicants", true],
          ["Loading: Uncontrolled hypertension", "SBP > 160mmHg — 20% loading or 12-mo exclusion", false],
          ["Accept: Controlled Type-2 Diabetes", "HbA1c ≤ 8% — accept with diabetes exclusion 12 mo", true],
        ] as [string, string, boolean][]).map(([name, desc, checked]) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${C.creamDark}` }}>
            <Toggle checked={checked} onChange={() => {}} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
              <div style={{ fontSize: 11, color: C.ink4, marginTop: 2 }}>{desc}</div>
            </div>
          </div>
        ))}
      </Card>
    </InnerLayout>
  );
}
