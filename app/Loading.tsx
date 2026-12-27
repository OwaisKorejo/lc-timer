"use client";

import { useEffect, useState } from "react";

export function InitialIcon() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const ready = () => setLoading(false);
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready);
    return () => window.removeEventListener("load", ready);
  }, []);
  return loading ? <link rel="icon" href="/loading.svg" /> : null;
}

export default function Loading({ children }: { children: string }) {
  return (
    <>
      <link rel="icon" href="/loading.svg" />
      <p role="status">{children}</p>
    </>
  );
}
