"use client";

import dynamic from "next/dynamic";

import config from "../../../../sanity.config";

// Render the Studio client-side only — it relies on browser APIs and must not
// be server-rendered.
const Studio = dynamic(() => import("sanity").then((mod) => mod.Studio), {
  ssr: false,
  loading: () => (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#07090E",
        color: "#949EB2",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      טוען את ניהול התוכן…
    </div>
  ),
});

export default function StudioPage() {
  return (
    <div dir="ltr" style={{ position: "fixed", inset: 0, overflow: "auto" }}>
      <Studio config={config} />
    </div>
  );
}
