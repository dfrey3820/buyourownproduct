"use client";

import { ADDONS, C, fmt } from "../constants";
import { useBima } from "../BimaContext";
import InnerLayout from "../components/InnerLayout";
import PageHead from "../components/PageHead";
import { Card, CardHead } from "../components/Card";
import Toggle from "../components/Toggle";
import Slider from "../components/Slider";

export default function CoveragePage() {
  const { ip, setIp, op, setOp, dental, setDental, mat, setMat, addons, setAddons } = useBima();

  const benefits: [string, string, string, string, number, (v: number) => void, number, number, number, string, string][] = [
    ["🏥", C.skyPale, "Inpatient Hospitalisation", "Admissions, surgeries, ICU, drugs, specialist fees", ip, setIp, 100000, 10000000, 100000, "KES 100K", "KES 10M"],
    ["🩺", C.goldPale, "Outpatient Cover", "GP, specialist, diagnostics, pharmacy", op, setOp, 20000, 500000, 10000, "KES 20K", "KES 500K"],
    ["🦷", C.clayPale, "Dental & Optical", "Dental treatment, optical frames & lenses", dental, setDental, 0, 80000, 5000, "Not covered", "KES 80K"],
    ["🤰", C.forestPale, "Maternity Cover", "Delivery, C-section, pre & postnatal care", mat, setMat, 0, 500000, 25000, "Not covered", "KES 500K"],
  ];

  return (
    <InnerLayout>
      <PageHead step="02" title="Coverage Design" sub="Set core benefits, limits, and optional riders for your product" />

      <Card>
        <CardHead icon="✏️" iconBg={C.clayPale} title="Product Identity" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label style={{ display: "block", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: C.ink3, marginBottom: 6 }}>Product Name</label>
            <input defaultValue="AfyaKwanza Comprehensive" style={{ width: "100%", padding: "10px 13px", background: C.cream, border: `1.5px solid ${C.sand}`, borderRadius: 9, fontSize: 13, fontFamily: "inherit", color: C.ink, outline: "none" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: C.ink3, marginBottom: 6 }}>Policy Period</label>
            <select style={{ width: "100%", padding: "10px 13px", background: C.cream, border: `1.5px solid ${C.sand}`, borderRadius: 9, fontSize: 13, fontFamily: "inherit", color: C.ink, outline: "none" }}>
              {["Annual (12 months)", "Bi-annual (6 months)", "Quarterly", "Monthly"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      <Card>
        <CardHead icon="💊" iconBg={C.forestPale} title="Core Benefits & Limits" sub="Set annual maximum per benefit" />
        {benefits.map(([ico, bg, name, desc, val, setVal, min, max, step, l, r]) => (
          <div key={name} style={{ padding: "18px 0", borderBottom: `1px solid ${C.creamDark}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>{ico}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{name}</div>
                <div style={{ fontSize: 11, color: C.ink4, marginTop: 1, fontWeight: 300 }}>{desc}</div>
              </div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 800, color: C.clay }}>{fmt(val)}</div>
            </div>
            <Slider min={min} max={max} step={step} value={val} onChange={setVal} leftLabel={l} rightLabel={r} />
          </div>
        ))}
      </Card>

      <Card>
        <CardHead icon="➕" iconBg={C.goldPale} title="Optional Riders & Add-ons" sub="Toggle benefits to customise premium" />
        {ADDONS.map((a) => (
          <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${C.creamDark}` }}>
            <Toggle checked={!!addons[a.id]} onChange={(v) => setAddons((prev) => ({ ...prev, [a.id]: v }))} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{a.label}</div>
              <div style={{ fontSize: 11, color: C.ink4, marginTop: 2, fontWeight: 300 }}>{a.desc}</div>
            </div>
            <div style={{ fontFamily: "monospace", fontSize: 12, color: C.forest, flexShrink: 0 }}>+KES {a.price.toLocaleString()}/yr</div>
          </div>
        ))}
      </Card>
    </InnerLayout>
  );
}
