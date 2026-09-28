"use client";

import { FlaskConical } from "lucide-react";
import { useEffect, useState } from "react";

export default function DemoModeNotice() {
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    const update = (event: Event) => {
      setDemoMode((event as CustomEvent<{ mode: "demo" | "live" }>).detail.mode === "demo");
    };
    window.addEventListener("ferretops:data-mode", update);
    return () => window.removeEventListener("ferretops:data-mode", update);
  }, []);

  if (!demoMode) return null;
  return (
    <aside className="demo-notice" role="status" aria-live="polite">
      <FlaskConical size={15} aria-hidden="true" />
      <span><strong>Sample data</strong> · Generated preview records, not live compliance evidence. Review actions are disabled.</span>
    </aside>
  );
}
