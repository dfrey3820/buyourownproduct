import { C } from "../constants";

export default function PageHead({ step, title, sub }: { step: string; title: string; sub: string }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: C.clay, marginBottom: 8 }}>
        Step {step} of 07 · {title}
      </div>
      <div style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>{title}</div>
      <div style={{ fontSize: 13, color: C.ink3, marginTop: 6, fontWeight: 300 }}>{sub}</div>
    </div>
  );
}
