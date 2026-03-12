import { C } from "../constants";

export default function Toast({ msg }: { msg: string }) {
  return (
    <div
      style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 999,
        background: C.ink, color: C.cream, borderLeft: `4px solid ${C.clay}`,
        borderRadius: 10, padding: "14px 20px", fontSize: 13,
        boxShadow: "0 20px 60px rgba(0,0,0,.3)", maxWidth: 320, lineHeight: 1.5,
      }}
    >
      {msg}
    </div>
  );
}
