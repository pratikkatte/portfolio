"use client";

import dynamic from "next/dynamic";

export default dynamic(() => import("./viewer"), {
  ssr: false,
  loading: () => <div className="resume-sheets">Loading résumé…</div>,
});
