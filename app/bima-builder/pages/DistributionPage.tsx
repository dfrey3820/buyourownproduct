"use client";

import { DIST, C } from "../constants";
import { useBima } from "../BimaContext";
import InnerLayout from "../components/InnerLayout";
import PageHead from "../components/PageHead";
import { Card, CardHead } from "../components/Card";
import Toggle from "../components/Toggle";

export default function DistributionPage() {
  const { distChannels, setDistChannels } = useBima();

  return (
    <InnerLayout>
      <PageHead step="05" title="Distribution" sub="Choose how your product reaches customers across all 47 counties" />

      <Card>
        <CardHead icon="📡" iconBg={C.clayPale} title="Distribution Channels" sub="Select all channels to activate" />
        {DIST.map((d) => (
          <div
            key={d.id}
            onClick={() => setDistChannels((prev) => ({ ...prev, [d.id]: !prev[d.id] }))}
            style={{
              display: "flex", alignItems: "flex-start", gap: 14, padding: 14,
              background: distChannels[d.id] ? C.clayPale : C.cream,
              border: `2px solid ${distChannels[d.id] ? C.clay + "80" : "transparent"}`,
              borderRadius: 12, marginBottom: 10, cursor: "pointer", transition: "all .2s",
            }}
          >
            <div style={{ fontSize: 26, flexShrink: 0, marginTop: 2 }}>{d.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{d.name}</div>
              <div style={{ fontSize: 12, color: C.ink3, lineHeight: 1.6, fontWeight: 300 }}>{d.desc}</div>
            </div>
            <div
              style={{
                width: 22, height: 22, borderRadius: "50%",
                background: distChannels[d.id] ? C.clay : "white",
                border: `2px solid ${distChannels[d.id] ? C.clay : C.sand}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 11, flexShrink: 0, marginTop: 2, transition: "all .2s",
              }}
            >
              {distChannels[d.id] ? "✓" : ""}
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <CardHead icon="💳" iconBg={C.forestPale} title="Premium Collection Methods" />
        {([
          ["M-Pesa STK Push (Lipa Na M-Pesa)", "Instant mobile money. Paybill 522522. All Safaricom lines.", true],
          ["M-Pesa Standing Order", "Recurring auto-debit. Reduces lapse rate.", true],
          ["Bank Direct Debit / RTGS", "KCB, Equity, NCBA, Co-op Bank corporate accounts.", true],
          ["Airtel Money", "Alternative for Airtel subscribers.", false],
          ["Card Payments (Visa / Mastercard)", "Online via Pesapal or DPO PayGate.", true],
          ["Payroll Deduction", "SACCO & HR payroll for group schemes.", false],
        ] as [string, string, boolean][]).map(([name, desc, def]) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "11px 0", borderBottom: `1px solid ${C.creamDark}` }}>
            <Toggle checked={def} onChange={() => {}} />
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
