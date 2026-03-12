"use client";

import { C, fmt } from "../constants";
import { useBima } from "../BimaContext";
import InnerLayout from "../components/InnerLayout";
import PageHead from "../components/PageHead";
import { Card, CardHead } from "../components/Card";
import Slider from "../components/Slider";

export default function PricingPage() {
  const { copay, setCopay, deduct, setDeduct, riskMult, setRiskMult, lrTarget, setLrTarget, pure } = useBima();

  return (
    <InnerLayout>
      <PageHead step="03" title="Pricing & Actuarial" sub="Configure risk loading, co-payment, deductibles, and age-band rate tables" />

      <Card>
        <CardHead icon="📊" iconBg={C.clayPale} title="Target Risk Profile" sub="Determines the base rate multiplier" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {([
            ["low", "🟢", "Low Risk", "Young, healthy. Low utilisation.", "1.00×", 1.0],
            ["med", "🟡", "Medium Risk", "Mixed age, moderate claims.", "1.25×", 1.25],
            ["high", "🔴", "High Risk", "Older, pre-existing conditions.", "1.65×", 1.65],
          ] as [string, string, string, string, string, number][]).map(([id, em, name, desc, mult, mVal]) => (
            <div
              key={id}
              onClick={() => setRiskMult(mVal)}
              style={{
                border: `2px solid ${riskMult === mVal ? C.clay : C.sand}`,
                background: riskMult === mVal ? C.clayPale : C.cream,
                borderRadius: 12, padding: 16, cursor: "pointer", textAlign: "center", transition: "all .2s",
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 8 }}>{em}</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{name}</div>
              <div style={{ fontSize: 11, color: C.ink4, marginBottom: 8, fontWeight: 300 }}>{desc}</div>
              <div style={{ fontFamily: "monospace", fontSize: 11, color: C.clay, fontWeight: 500 }}>{mult} loading</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHead icon="💰" iconBg={C.skyPale} title="Member Cost Sharing" sub="Co-payment and deductibles reduce premium, shift cost to member" />
        <div style={{ marginBottom: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Outpatient Co-payment</span>
            <span style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 500, color: C.clay }}>{copay}%</span>
          </div>
          <Slider min={0} max={50} step={5} value={copay} onChange={setCopay} leftLabel="0% (insurer pays all)" rightLabel="50%" />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Annual Inpatient Deductible</span>
            <span style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 500, color: C.clay }}>{fmt(deduct)}</span>
          </div>
          <Slider min={0} max={50000} step={2500} value={deduct} onChange={setDeduct} leftLabel="KES 0" rightLabel="KES 50,000" />
        </div>
      </Card>

      <Card>
        <CardHead icon="📋" iconBg={C.goldPale} title="Age-Band Rate Table" sub="Auto-generated rates (medium risk baseline)" />
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                {["Age Band", "Risk Multiple", "Exp. Claims", "Monthly Rate", "Status"].map((h) => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 12px", background: C.cream, borderBottom: `2px solid ${C.sand}`, fontFamily: "monospace", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", color: C.ink4 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {([
                ["0–17", "0.60×", "Low", 0.6],
                ["18–30", "0.80×", "Low–Med", 0.8],
                ["31–40", "1.00×", "Medium", 1.0],
                ["41–50", "1.40×", "Med–High", 1.4],
                ["51–60", "1.90×", "High", 1.9],
                ["61–70", "2.60×", "Very High", 2.6],
                ["71+", "3.50×", "Extreme", 3.5],
              ] as [string, string, string, number][]).map(([age, mult, exp, m], i) => (
                <tr key={age} style={{ background: i % 2 === 0 ? "white" : C.cream }}>
                  <td style={{ padding: "9px 12px", color: C.ink2 }}>{age} yrs</td>
                  <td style={{ padding: "9px 12px", color: C.ink3 }}>{mult}</td>
                  <td style={{ padding: "9px 12px", color: C.ink3 }}>{exp}</td>
                  <td style={{ padding: "9px 12px", fontFamily: "monospace", fontWeight: 600, color: C.clayDark }}>
                    KES {Math.round((pure / 12) * m).toLocaleString()}
                  </td>
                  <td style={{ padding: "9px 12px", color: m > 2 ? C.danger : C.success, fontFamily: "monospace", fontSize: 11 }}>
                    {m > 2 ? "UW required" : "Active"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Loss Ratio Target</span>
            <span style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 500, color: C.clay }}>{lrTarget}%</span>
          </div>
          <Slider min={55} max={85} step={1} value={lrTarget} onChange={setLrTarget} leftLabel="55% conservative" rightLabel="85% competitive" />
        </div>
      </Card>
    </InnerLayout>
  );
}
