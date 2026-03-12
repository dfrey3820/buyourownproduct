"use client";

import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from "react";
import { ADDONS } from "./constants";

interface BimaContextType {
  page: number;
  done: Set<number>;
  product: string;
  ip: number;
  op: number;
  dental: number;
  mat: number;
  copay: number;
  deduct: number;
  riskMult: number;
  addons: Record<string, boolean>;
  distChannels: Record<string, boolean>;
  lrTarget: number;
  toast: string | null;

  setProduct: (v: string) => void;
  setIp: (v: number) => void;
  setOp: (v: number) => void;
  setDental: (v: number) => void;
  setMat: (v: number) => void;
  setCopay: (v: number) => void;
  setDeduct: (v: number) => void;
  setRiskMult: (v: number) => void;
  setAddons: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  setDistChannels: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  setLrTarget: (v: number) => void;

  goPage: (n: number) => void;
  showToast: (msg: string | null) => void;

  si: number;
  addonTotal: number;
  pure: number;
  gross: number;
  monthly: number;
  score: number;
  activeAddons: string[];
}

const BimaContext = createContext<BimaContextType | null>(null);

export function useBima(): BimaContextType {
  const ctx = useContext(BimaContext);
  if (!ctx) throw new Error("useBima must be used within BimaProvider");
  return ctx;
}

export function BimaProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState(0);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [product, setProduct] = useState("health");
  const [ip, setIp] = useState(1000000);
  const [op, setOp] = useState(100000);
  const [dental, setDental] = useState(30000);
  const [mat, setMat] = useState(150000);
  const [copay, setCopay] = useState(20);
  const [deduct, setDeduct] = useState(5000);
  const [riskMult, setRiskMult] = useState(1.25);
  const [addons, setAddons] = useState<Record<string, boolean>>({});
  const [distChannels, setDistChannels] = useState<Record<string, boolean>>({ mobile: true, broker: true });
  const [toast, setToast] = useState<string | null>(null);
  const [lrTarget, setLrTarget] = useState(72);

  const si = ip + op + dental + mat;
  const addonTotal = ADDONS.reduce((a, x) => a + (addons[x.id] ? x.price : 0), 0);
  let base = si * 0.045 * riskMult;
  base *= (1 - copay * 0.004) * (1 - Math.min(deduct / 100000, 0.08));
  const pure = Math.round(base + addonTotal);
  const gross = Math.round(pure * 1.28 + pure * 0.0045 + 40);
  const monthly = Math.round(gross / 12);
  const score = Math.min(100, Math.round(40 + (si / 1500000) * 40 + Object.values(addons).filter(Boolean).length * 3));
  const activeAddons = ADDONS.filter((a) => addons[a.id]).map((a) => a.id.toUpperCase());

  const goPage = useCallback(
    (n: number) => {
      if (n < 0 || n > 6) return;
      setDone((prev) => {
        const s = new Set(prev);
        if (n > page) for (let i = 0; i < n; i++) s.add(i);
        return s;
      });
      setPage(n);
      setToast(null);
    },
    [page],
  );

  const showToast = useCallback((msg: string | null) => {
    if (!msg) {
      setToast(null);
      return;
    }
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const value = useMemo(
    () => ({
      page, done, product, ip, op, dental, mat, copay, deduct, riskMult, addons, distChannels, lrTarget, toast,
      setProduct, setIp, setOp, setDental, setMat, setCopay, setDeduct, setRiskMult, setAddons, setDistChannels, setLrTarget,
      goPage, showToast,
      si, addonTotal, pure, gross, monthly, score, activeAddons,
    }),
    [page, done, product, ip, op, dental, mat, copay, deduct, riskMult, addons, distChannels, lrTarget, toast,
      goPage, showToast, si, addonTotal, pure, gross, monthly, score, activeAddons],
  );

  return <BimaContext.Provider value={value}>{children}</BimaContext.Provider>;
}
