"use client";

import { STEPS, PRODUCTS, C, navStyles } from "../constants";
import { useBima } from "../BimaContext";
import StepBtn from "../components/StepBtn";
import Toast from "../components/Toast";

export default function ProductTypePage() {
  const { product, setProduct, gross, toast, goPage, showToast, setAddons } = useBima();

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

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 60px)" }}>
        {/* Left hero */}
        <div style={{ background: C.ink, padding: "64px 52px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: C.clayLight, marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 1, background: C.clayLight }} />
            Insurance Product Builder · Kenya
          </div>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 56, fontWeight: 900, lineHeight: 1.0, letterSpacing: -2, color: C.cream, marginBottom: 24 }}>
            Build. Price.
            <br />
            <span style={{ color: C.clayLight, fontStyle: "italic" }}>Launch.</span>
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(250,247,242,.5)", maxWidth: 420, marginBottom: 36, fontWeight: 300 }}>
            Design compliant, actuarially-sound insurance products for the Kenyan market — from concept to IRA filing in one guided platform.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => goPage(1)} style={{ background: C.clay, color: "white", border: "none", borderRadius: 10, padding: "13px 28px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
              Start Building →
            </button>
            <button
              onClick={() => {
                setAddons({ tele: true, well: true, pa: true });
                goPage(1);
                showToast("📦 Demo loaded!");
              }}
              style={{ background: "transparent", color: "rgba(250,247,242,.65)", border: "1px solid rgba(250,247,242,.2)", borderRadius: 10, padding: "13px 28px", fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}
            >
              Load Demo
            </button>
          </div>
          <div style={{ display: "flex", gap: 32, marginTop: 48, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,.07)", flexWrap: "wrap" }}>
            {([["47", "Counties"], ["8", "Product Classes"], ["IRA", "Compliant"], ["M-Pesa", "Integrated"]] as [string, string][]).map(([v, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 800, color: C.clayLight }}>{v}</div>
                <div style={{ fontSize: 10, color: "rgba(250,247,242,.3)", textTransform: "uppercase", letterSpacing: 1, marginTop: 3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: product picker */}
        <div style={{ background: C.clayPale, padding: "48px 40px 48px 32px", display: "flex", flexDirection: "column", justifyContent: "center", borderLeft: `1px solid ${C.sand}` }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 700, color: C.clayDark, marginBottom: 18 }}>Choose a Product Class</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {PRODUCTS.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  setProduct(p.id);
                  goPage(1);
                }}
                style={{
                  background: "white",
                  border: `2px solid ${product === p.id ? C.clay : "transparent"}`,
                  borderRadius: 14, padding: 16, cursor: "pointer", transition: "all .2s",
                  boxShadow: product === p.id ? `0 0 0 3px rgba(196,98,45,.15)` : "0 2px 8px rgba(26,18,8,.06)",
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 8 }}>{p.icon}</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{p.name}</div>
                <div style={{ fontSize: 10, color: C.ink4, lineHeight: 1.5, marginBottom: 8, fontWeight: 300 }}>{p.desc}</div>
                <span style={{ display: "inline-block", background: p.tagColor + "18", color: p.tagColor, fontFamily: "monospace", fontSize: 9, padding: "2px 7px", borderRadius: 4, letterSpacing: 0.5 }}>
                  {p.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {toast && <Toast msg={toast} />}
    </div>
  );
}
