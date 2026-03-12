export const STEPS = [
  "Product Type",
  "Coverage",
  "Pricing",
  "Underwriting",
  "Distribution",
  "Compliance",
  "Launch",
];

export const PRODUCTS = [
  { id: "health", icon: "🏥", name: "Health Insurance", desc: "Inpatient, outpatient, dental & optical", tag: "Most Popular", tagColor: "#7c3aed" },
  { id: "life", icon: "🛡️", name: "Life Insurance", desc: "Term, whole life, endowment, group life", tag: "Regulated", tagColor: "#059669" },
  { id: "agri", icon: "🌾", name: "Agriculture", desc: "Index-based weather, livestock, crop yield", tag: "Climate-linked", tagColor: "#b45309" },
  { id: "motor", icon: "🚗", name: "Motor Insurance", desc: "TP, comprehensive, boda-boda, fleet", tag: "Compulsory", tagColor: "#059669" },
  { id: "micro", icon: "📱", name: "Micro Insurance", desc: "Mobile-first, M-Pesa, hospital cash, funeral", tag: "Inclusive", tagColor: "#0369a1" },
  { id: "property", icon: "🏠", name: "Property & Fire", desc: "Domestic, commercial, flood, all-risks", tag: "Commercial", tagColor: "#b45309" },
  { id: "travel", icon: "✈️", name: "Travel Insurance", desc: "Outbound, Schengen, medevac, diaspora", tag: "Diaspora", tagColor: "#0369a1" },
  { id: "liability", icon: "⚖️", name: "Liability", desc: "Public, employers, PI, D&O, cyber", tag: "Corporate", tagColor: "#059669" },
];

export const ADDONS = [
  { id: "evac", label: "Medical Evacuation & Repatriation", desc: "Emergency airlift, body repatriation", price: 1200 },
  { id: "funeral", label: "Last Expense / Funeral Benefit", desc: "KES 150,000 funeral cover for principal", price: 800 },
  { id: "pa", label: "Personal Accident (PA) Rider", desc: "Accidental death, permanent disability", price: 1500 },
  { id: "tele", label: "Telemedicine & Mental Health", desc: "Unlimited tele-consults, 10 therapy sessions", price: 950 },
  { id: "ci", label: "Critical Illness Lump Sum", desc: "KES 500K payout — cancer, heart attack, stroke", price: 2800 },
  { id: "hiv", label: "HIV/AIDS Management Programme", desc: "ARVs, CD4 monitoring, counselling", price: 3500 },
  { id: "well", label: "Wellness & Preventive Care", desc: "Annual wellness check, vaccinations", price: 600 },
];

export const DIST = [
  { id: "mobile", icon: "📱", name: "Mobile App & USSD (*384#)", desc: "Direct-to-consumer. M-Pesa instant enrolment across all 47 counties." },
  { id: "broker", icon: "🤝", name: "Broker & Agent Network", desc: "IRA-licensed brokers. Up to 15% commission. Dedicated broker portal." },
  { id: "bank", icon: "🏦", name: "Bancassurance Partners", desc: "KCB, Equity, Co-op, Stanbic, NCBA. Bundled with bank accounts & loans." },
  { id: "sacco", icon: "🌾", name: "SACCO & MFI Network", desc: "Group enrolment via SACCOs. Salary deduction. Rural Kenya reach." },
  { id: "corp", icon: "🏢", name: "Corporate HR Integration", desc: "API integration with SAP, BambooHR. Payroll deduction." },
  { id: "embed", icon: "🛒", name: "Embedded Insurance API", desc: "REST API embed into fintech, ride-hailing, travel platforms." },
];

export const COMPLIANCE = [
  { status: "pass" as const, title: "Policy Wording Document", desc: "Full IRA-compliant policy with benefit schedules, exclusions & claims procedure." },
  { status: "pass" as const, title: "Actuarial Certification", desc: "Premium rates certified by FASK. Includes loss ratio projections & solvency analysis." },
  { status: "pass" as const, title: "Premium Rate Schedule", desc: "Age-banded tables with all levies: IRA 0.2%, PHF 0.25%, Training 0.2%." },
  { status: "pass" as const, title: "Proposal Form & KYC Docs", desc: "Member application forms per CBK AML/KYC Guidelines (POCAMLA 2009)." },
  { status: "pass" as const, title: "Consumer Disclosure Statement", desc: "Plain-language guide in English & Swahili per IRA Consumer Protection Guidelines 2019." },
  { status: "pass" as const, title: "Complaints Handling Procedure", desc: "Internal resolution process + IRA Ombudsman escalation pathway." },
  { status: "warn" as const, title: "Reinsurance Treaty Evidence", desc: "⚠ Upload required — needed for sum insured exceeding KES 5M per life." },
  { status: "warn" as const, title: "Board / Management Resolution", desc: "⚠ Pending — signed board resolution required before IRA final submission." },
];

export const C = {
  clay: "#C4622D",
  clayDark: "#9E4A1E",
  clayLight: "#E8845A",
  clayPale: "#FDF0E8",
  forest: "#2D5016",
  forestMid: "#3D6B1F",
  forestPale: "#EEF4E8",
  cream: "#FAF7F2",
  creamDark: "#F2EDE4",
  sand: "#E8DDD0",
  ink: "#1A1208",
  ink2: "#3D2E1A",
  ink3: "#6B5740",
  ink4: "#9C8872",
  gold: "#C9922A",
  goldPale: "#FDF6E8",
  sky: "#1B6CA8",
  skyPale: "#E8F2FB",
  success: "#2D7A3A",
  warn: "#C9922A",
  danger: "#C4293C",
};

export const navStyles = {
  app: { fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: C.cream, minHeight: "100vh", color: C.ink } as React.CSSProperties,
  nav: { position: "sticky" as const, top: 0, zIndex: 50, background: "rgba(250,247,242,.97)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.sand}`, display: "flex", alignItems: "center", padding: "0 24px", height: 60, gap: 0 } as React.CSSProperties,
  logo: { fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 800, color: C.clay, display: "flex", alignItems: "center", gap: 8, marginRight: 32, flexShrink: 0 } as React.CSSProperties,
  logoMark: { width: 30, height: 30, background: C.clay, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, color: "white" } as React.CSSProperties,
  steps: { display: "flex", alignItems: "stretch", gap: 0, flex: 1, overflowX: "auto" as const } as React.CSSProperties,
  prem: { fontFamily: "monospace", fontSize: 12, background: C.clayPale, color: C.clayDark, border: `1px solid rgba(196,98,45,.2)`, padding: "5px 12px", borderRadius: 20, marginLeft: "auto", flexShrink: 0 } as React.CSSProperties,
};

export function fmt(n: number): string {
  if (!n) return "Not covered";
  if (n >= 1e6) return "KES " + (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
  return "KES " + n.toLocaleString();
}
