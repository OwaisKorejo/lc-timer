"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// English Paper 1, Wednesday 9 June 2027, 9:30am Irish time
const TARGET = Date.parse("2027-06-09T09:30:00+01:00");
const DAY = 86_400_000;
const UNITS = ["h", "m", "s", "ms"];
const TABS = ["home", "countdown", "study", "questions", "papers"] as const;
const Questions = dynamic(() => import("./questions/Questions"), {
  loading: () => <p role="status">Loading…</p>,
});
// [focus, break] in minutes
const PRESETS = [
  [25, 5],
  [50, 10],
  [90, 20],
];
const MIN = 60_000;

const toggleTheme = (e: React.MouseEvent) => {
  const root = document.documentElement;
  const dark =
    root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const apply = () => {
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  };

  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return apply();

  // new theme splashes outward from the click until it covers the far corner
  const { clientX: x, clientY: y } = e;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  document.startViewTransition(apply).ready.then(() =>
    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 700,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    ),
  );
};

const beep = () => {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain).connect(ctx.destination);
    osc.frequency.value = 660;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
    osc.onended = () => ctx.close();
  } catch {}
};

function Countdown() {
  const [days, setDays] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const parts = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let id = 0;
    const tick = () => {
      const left = TARGET - Date.now();
      if (left <= 0) {
        setDone(true);
        setDays(0);
        return;
      }
      setDays(Math.floor(left / DAY));
      // written straight to the DOM so React doesn't re-render every frame
      const millis = Math.floor(left % DAY);
      const secs = Math.floor(millis / 1000);
      [
        [Math.floor(secs / 3600), 2],
        [Math.floor(secs / 60) % 60, 2],
        [secs % 60, 2],
        [millis % 1000, 3],
      ].forEach(([value, width], i) => {
        const el = parts.current[i];
        if (el) el.textContent = String(value).padStart(width, "0");
      });
      id = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (days !== null) document.title = `${days}d · lc`;
  }, [days]);

  return (
    <>
      <p className="text-xs tracking-wide text-muted">wed 9 june 2027 · 9:30</p>

      <div
        className={`flex flex-col items-center gap-4 font-mono font-light tabular-nums transition-opacity duration-700 ${
          days === null ? "opacity-0" : "opacity-100"
        }`}
      >
        <h1 className="flex items-baseline gap-3">
          <span className="text-[28vw] leading-none tracking-tighter sm:text-[13rem]">
            {done ? "now" : days}
          </span>
          {!done && (
            <span className="text-xl text-muted sm:text-3xl">
              {days === 1 ? "day" : "days"}
            </span>
          )}
        </h1>
        <p
          className={`flex gap-3 text-lg sm:gap-4 sm:text-2xl ${done ? "invisible" : ""}`}
        >
          {UNITS.map((unit, i) => (
            <span key={unit}>
              <span
                ref={(el) => {
                  parts.current[i] = el;
                }}
              />
              <span className="text-muted">{unit}</span>
            </span>
          ))}
        </p>
      </div>

      <p className="text-sm tracking-wide text-muted">till the leaving cert</p>
    </>
  );
}

function Study({ active }: { active: boolean }) {
  const [preset, setPreset] = useState(0);
  const [onBreak, setOnBreak] = useState(false);
  const [left, setLeft] = useState(PRESETS[0][0] * MIN);
  const [running, setRunning] = useState(false);
  const endAt = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const ms = endAt.current - Date.now();
      if (ms > 0) return setLeft(ms);
      beep();
      const next = PRESETS[preset][onBreak ? 0 : 1] * MIN;
      endAt.current = Date.now() + next;
      setOnBreak(!onBreak);
      setLeft(next);
    }, 200);
    return () => clearInterval(id);
  }, [running, preset, onBreak]);

  const reset = (i = preset) => {
    setPreset(i);
    setRunning(false);
    setOnBreak(false);
    setLeft(PRESETS[i][0] * MIN);
  };

  const toggle = () => {
    endAt.current = Date.now() + left;
    setRunning(!running);
  };

  const secs = Math.ceil(left / 1000);
  const time = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
  const phase = onBreak ? "break" : "focus";

  useEffect(() => {
    if (active) document.title = `${time} · ${phase}`;
  }, [active, time, phase]);

  return (
    <div className={active ? "contents" : "hidden"}>
      <p className="flex gap-5 font-mono text-xs tracking-wide">
        {PRESETS.map(([focus, rest], i) => (
          <button
            key={focus}
            onClick={() => reset(i)}
            className={`cursor-pointer transition-colors duration-300 hover:text-foreground ${
              preset === i ? "text-foreground" : "text-muted"
            }`}
          >
            {focus}/{rest}
          </button>
        ))}
      </p>

      <h1 className="font-mono text-[22vw] leading-none font-light tracking-tighter tabular-nums sm:text-[11rem]">
        {time}
      </h1>

      <p className="flex gap-5 text-sm tracking-wide">
        <button
          onClick={toggle}
          className="cursor-pointer underline underline-offset-4"
        >
          {running ? "pause" : "start"}
        </button>
        <button
          onClick={() => reset()}
          className="cursor-pointer text-muted transition-colors duration-300 hover:text-foreground"
        >
          reset
        </button>
      </p>
    </div>
  );
}

export default function Home() {
  const [route, setRoute] = useState("");
  const tab = TABS.find((t) => t === route.split("/")[0]) ?? "home";
  const browsing = tab === "questions" || tab === "papers";

  useEffect(() => {
    if (tab === "home") document.title = "lc timer";
  }, [tab]);

  useEffect(() => {
    const sync = () => {
      setRoute(window.location.hash.slice(1));
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <main
      className={`relative flex flex-1 flex-col items-center gap-10 ${browsing ? "px-4 pt-20 pb-10" : "justify-center px-6 select-none"}`}
    >
      <button
        onClick={toggleTheme}
        aria-label="toggle dark mode"
        className="absolute top-5 right-3 cursor-pointer p-1 sm:right-5 text-muted transition-colors duration-300 hover:text-foreground"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <circle
            cx="8"
            cy="8"
            r="6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
        </svg>
      </button>

      <nav className="absolute top-5 flex min-h-6 items-center gap-3 text-xs tracking-wide max-[420px]:left-4 max-[350px]:gap-2 max-[350px]:text-[11px] sm:gap-5 sm:text-sm">
        {TABS.map((t) => (
          <a
            key={t}
            href={`#${t}`}
            aria-current={tab === t ? "page" : undefined}
            className={`cursor-pointer transition-colors duration-300 hover:text-foreground ${
              tab === t ? "text-foreground" : "text-muted"
            }`}
          >
            {t}
          </a>
        ))}
      </nav>

      {tab === "home" && (
        <section className="study-home">
          <h1>lc timer</h1>
          <div>
            <a href="#questions">
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14" />
              </svg>
              questions by topic
            </a>
            <a href="#papers">
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="M10 21H4V3h10l5 5v3M14 3v5h5M7 9h4M7 13h3M19 19l3 3" />
                <circle cx="16" cy="16" r="4" />
              </svg>
              past paper finder
            </a>
          </div>
        </section>
      )}
      {tab === "countdown" && <Countdown />}
      {/* stays mounted so a running timer survives switching tabs */}
      <Study active={tab === "study"} />

      {browsing && <Questions key={route} route={route} />}

      <a
        href="https://owaiskorejo.com"
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex items-center gap-1.5 text-base tracking-wide text-foreground ${browsing ? "" : "absolute bottom-6"}`}
      >
        <span>
          made for fun by{" "}
          <span className="underline underline-offset-4">owais</span>
        </span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path d="M2 8 8 2M3.5 2H8v4.5" />
        </svg>
      </a>
    </main>
  );
}
