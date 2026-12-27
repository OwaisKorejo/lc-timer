"use client";

import { useEffect, useState } from "react";

const PHOTO = "lc-central-background";

async function resizePhoto(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(
      1,
      1920 / Math.max(image.naturalWidth, image.naturalHeight),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function Appearance({ settings }: { settings: boolean }) {
  const [theme, setTheme] = useState("");
  const [background, setBackground] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const sync = () =>
      setTheme(
        document.documentElement.dataset.theme ||
          (system.matches ? "dark" : "light"),
      );
    sync();
    system.addEventListener("change", sync);
    try {
      setBackground(localStorage.getItem(PHOTO) ?? "");
    } catch {}
    return () => system.removeEventListener("change", sync);
  }, []);

  function chooseTheme(mode: string) {
    document.documentElement.dataset.theme = mode;
    setTheme(mode);
    try {
      localStorage.setItem("theme", mode);
    } catch {
      setMessage("Theme changed for this visit only.");
    }
  }

  async function changePhoto(file?: File) {
    setBusy(true);
    setMessage("");
    try {
      const data = file ? await resizePhoto(file) : "";
      if (data) localStorage.setItem(PHOTO, data);
      else localStorage.removeItem(PHOTO);
      setBackground(data);
    } catch {
      setMessage(
        file
          ? "Couldn’t save this image. Try a smaller JPEG or PNG, or enable browser storage."
          : "Couldn’t remove the saved background.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="backdrop" aria-hidden>
        {background && <img src={background} alt="" />}
      </div>
      {settings && (
        <section className="appearance">
          <h1>appearance</h1>
          <div className="appearance-row">
            <span>theme</span>
            <div>
              {["light", "dark"].map((mode) => (
                <button
                  key={mode}
                  aria-pressed={theme === mode}
                  onClick={() => chooseTheme(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
          <div className="appearance-row">
            <span>background</span>
            <div>
              {background && (
                <button disabled={busy} onClick={() => changePhoto()}>
                  remove
                </button>
              )}
              <label className="photo-picker">
                {busy
                  ? "saving…"
                  : background
                    ? "replace image"
                    : "upload image"}
                <input
                  type="file"
                  accept="image/*"
                  disabled={busy}
                  aria-label="Upload background image"
                  onChange={(e) => {
                    const file = e.currentTarget.files?.[0];
                    e.currentTarget.value = "";
                    if (file) void changePhoto(file);
                  }}
                />
              </label>
            </div>
          </div>
          <p role="status">
            {message || "Your background stays in this browser."}
          </p>
        </section>
      )}
    </>
  );
}
