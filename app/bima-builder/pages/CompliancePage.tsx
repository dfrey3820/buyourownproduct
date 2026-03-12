"use client";

import { COMPLIANCE, C } from "../constants";
import { useBima } from "../BimaContext";
import InnerLayout from "../components/InnerLayout";
import PageHead from "../components/PageHead";
import { Card, CardHead } from "../components/Card";

export default function CompliancePage() {
  const { showToast } = useBima();

  return (
    <InnerLayout>
      <PageHead step="06" title="Compliance & IRA" sub="Insurance Regulatory Authority Kenya — product approval checklist and document generation" />

      <Card>
        <CardHead icon="✅" iconBg={C.forestPale} title="IRA Product Approval Checklist" sub="Required under Insurance Act Cap 487 and IRA Prudential Guidelines" />
        {COMPLIANCE.map((c) => (
          <div key={c.title} style={{ display: "flex", alignItems: "flex-start", gap: 13, padding: "14px 0", borderBottom: `1px solid ${C.creamDark}` }}>
            <div
              style={{
                width: 26, height: 26, borderRadius: "50%",
                background: c.status === "pass" ? "rgba(45,122,58,.12)" : "rgba(201,146,42,.12)",
                color: c.status === "pass" ? C.success : C.warn,
                border: `1.5px solid ${c.status === "pass" ? "rgba(45,122,58,.25)" : "rgba(201,146,42,.3)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1,
              }}
            >
              {c.status === "pass" ? "✓" : "!"}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{c.title}</div>
              <div style={{ fontSize: 12, color: C.ink4, lineHeight: 1.6, fontWeight: 300 }}>{c.desc}</div>
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <CardHead icon="📄" iconBg={C.skyPale} title="Generated Document Pack" sub="Click to preview or download" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {([
            ["📋", "Policy Wording", "Full IRA-compliant document · PDF", false],
            ["📊", "Premium Rate Tables", "Age-banded Excel spreadsheet", false],
            ["📝", "Member Proposal Form", "Fillable PDF with KYC fields", false],
            ["📖", "Consumer Disclosure", "English + Swahili · PDF", false],
            ["🔢", "Actuarial Report", "Preliminary pricing memo", false],
            ["🏛️", "IRA Submission Pack", "Complete filing bundle · ZIP", true],
          ] as [string, string, string, boolean][]).map(([ico, name, desc, featured]) => (
            <div
              key={name}
              onClick={() => showToast(`⬇ ${name} — downloading...`)}
              style={{
                padding: 16,
                border: `1.5px solid ${featured ? C.clay + "50" : C.sand}`,
                borderRadius: 12, cursor: "pointer",
                background: featured ? C.clayPale : C.cream, transition: "all .2s",
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 8 }}>{ico}</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 13, fontWeight: 700, marginBottom: 3, color: featured ? C.clayDark : C.ink }}>{name}</div>
              <div style={{ fontSize: 10, color: featured ? C.clay : C.ink4 }}>{desc}</div>
            </div>
          ))}
        </div>
      </Card>
    </InnerLayout>
  );
}
