"use client";

import { useEffect } from "react";

function showLoader() {
  const icon = document.createElement("link");
  icon.rel = "icon";
  icon.type = "image/svg+xml";
  icon.href = "/loading.svg";
  document.head.append(icon);
  return () => icon.remove();
}

export function InitialIcon() {
  useEffect(() => {
    if (document.readyState === "complete") return;
    const restore = showLoader();
    window.addEventListener("load", restore);
    return () => {
      window.removeEventListener("load", restore);
      restore();
    };
  }, []);
  return null;
}

export default function Loading({ children }: { children: string }) {
  useEffect(showLoader, []);
  return <p role="status">{children}</p>;
}
