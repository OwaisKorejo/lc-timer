"use client";

import Appearance from "./Appearance";
import dynamic from "next/dynamic";
import { memo, useEffect, useRef, useState } from "react";

// English Paper 1, Wednesday 9 June 2027, 9:30am Irish time
const TARGET = Date.parse("2027-06-09T09:30:00+01:00");
const DAY = 86_400_000;

const PAGES = [
  "home",
  "countdown",
  "study",
  "questions",
  "papers",
  "notes",
] as const;
const Questions = memo(
  dynamic(() => import("./questions/Questions"), {
    loading: () => <p role="status">Loading…</p>,
  }),
);
// [focus, break] in minutes
const PRESETS = [
  [25, 5],
  [50, 10],
  [90, 20],
];
const MIN = 60_000;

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

const pad = (value: number) => String(value).padStart(2, "0");

function ExamClock({ full }: { full: boolean }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, TARGET - Date.now()));
    tick();
    const id = setInterval(tick, full ? 1000 : 30000);
    return () => clearInterval(id);
  }, [full]);
  if (remaining === null) return null;
  const days = Math.floor(remaining / DAY);
  const seconds = Math.floor((remaining % DAY) / 1000);
  const unit = days === 1 ? "day" : "days";
  if (!full)
    return (
      <a href="#countdown" title="Leaving Cert countdown">
        {remaining ? `${days} ${unit}` : "now"}
      </a>
    );
  return (
    <>
      <p className="text-xs tracking-wide">wed 9 june 2027 · 9:30</p>
      <div className="text-center font-mono font-light tabular-nums">
        <h1 className="flex items-baseline justify-center gap-3">
          <span className="text-[28vw] leading-none tracking-tighter sm:text-[13rem]">
            {remaining ? days : "now"}
          </span>
          {remaining > 0 && <span className="text-xl sm:text-3xl">{unit}</span>}
        </h1>
        {remaining > 0 && (
          <p className="mt-4 text-lg sm:text-2xl">
            {pad(Math.floor(seconds / 3600))}h{" "}
            {pad(Math.floor(seconds / 60) % 60)}m {pad(seconds % 60)}s
          </p>
        )}
      </div>
      <p className="text-sm tracking-wide">till the leaving cert</p>
    </>
  );
}

type Session = { rest: boolean; remaining: number; deadline: number | null };

function useStudy() {
  const [preset, setPreset] = useState(0);
  const [session, setSession] = useState<Session | null>(null);
  const [focusHidden, setFocusHidden] = useState(false);
  const deadline = session?.deadline;
  const rest = session?.rest ?? false;
  const [focusMinutes, restMinutes] = PRESETS[preset];

  useEffect(() => {
    if (!deadline) return;
    const tick = () => {
      const now = Date.now();
      if (now < deadline) {
        setSession({ rest, remaining: deadline - now, deadline });
        return;
      }
      // Keep phase boundaries anchored even after a backgrounded tab wakes up.
      const cycle = (focusMinutes + restMinutes) * MIN;
      const elapsed = (now - deadline) % cycle;
      const nextDuration = (rest ? focusMinutes : restMinutes) * MIN;
      const nextRest = elapsed < nextDuration ? !rest : rest;
      const remaining =
        (elapsed < nextDuration ? nextDuration : cycle) - elapsed;
      setSession({ rest: nextRest, remaining, deadline: now + remaining });
      beep();
    };
    const id = setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [deadline, rest, focusMinutes, restMinutes]);

  function start() {
    const remaining = focusMinutes * MIN;
    setFocusHidden(false);
    setSession({ rest: false, remaining, deadline: Date.now() + remaining });
  }
  function pauseOrResume() {
    if (!session) return;
    const now = Date.now();
    setSession(
      deadline
        ? { rest, remaining: Math.max(0, deadline - now), deadline: null }
        : { ...session, deadline: now + session.remaining },
    );
  }
  const seconds = Math.ceil((session?.remaining ?? focusMinutes * MIN) / 1000);
  const time = pad(Math.floor(seconds / 60)) + ":" + pad(seconds % 60);
  return {
    preset,
    setPreset,
    session,
    rest,
    focusHidden,
    setFocusHidden,
    start,
    pauseOrResume,
    time,
    end: () => setSession(null),
  };
}

function Eye({ hidden }: { hidden: boolean }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {hidden && <path d="M3 3l18 18" />}
    </svg>
  );
}

export default function Home() {
  const main = useRef<HTMLElement>(null);
  const [route, setRoute] = useState("");
  const tab = PAGES.find((t) => t === route.split("/")[0]) ?? "home";
  const browsing =
    tab === "questions" || tab === "papers" || tab === "notes";
  const study = useStudy();
  const [daysHidden, setDaysHidden] = useState(false);
  const hidden = study.session ? !study.rest && study.focusHidden : daysHidden;
  const phase = study.rest ? "break" : "focus";
  useEffect(() => {
    if (!browsing)
      document.title =
        tab === "home"
          ? "studyfree"
          : (tab === "study" ? "Study session" : "Countdown") + " · studyfree";
  }, [tab, browsing]);

  useEffect(() => {
    const sync = () => {
      setRoute(window.location.hash.slice(1));
      main.current?.scrollTo(0, 0);
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <main
      ref={main}
      className={`flex flex-1 flex-col items-center gap-10 ${browsing ? "fixed inset-x-0 bottom-0 top-[calc(44px+1.4rem)] overflow-y-auto px-4 pt-3 pb-10" : "relative justify-center px-5 py-24 select-none"}`}
    >
      <Appearance />
      <header className="corners">
        <div>
          <button
            type="button"
            className="icon-link"
            popoverTarget="appearance"
            aria-label="Settings"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M3 7h3m5 0h10M3 17h10m5 0h3" />
              <circle cx="8.5" cy="7" r="2.5" />
              <circle cx="15.5" cy="17" r="2.5" />
            </svg>
          </button>
          {tab !== "home" && (
            <a href="#home" className="home-link">
              studyfree
            </a>
          )}
        </div>
        <div className="corner-clock">
          {!hidden &&
            (study.session ? (
              <a href="#study">
                {phase} {study.time}
                {!study.session.deadline ? " · paused" : ""}
              </a>
            ) : (
              <ExamClock full={false} />
            ))}
          {!study.rest && (
            <button
              className="icon-link"
              aria-label={`${hidden ? "Show" : "Hide"} ${study.session ? "focus timer" : "countdown"}`}
              onClick={() =>
                study.session
                  ? study.setFocusHidden(!hidden)
                  : setDaysHidden(!hidden)
              }
            >
              <Eye hidden={hidden} />
            </button>
          )}
        </div>
      </header>
      {tab === "home" && (
        <section className="study-home">
          <h1>studyfree</h1>
          <div>
            <a href="#questions">
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14" />
              </svg>
              questions by topic
            </a>
            <a href="#notes">
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14.5h7M9 18h4" />
              </svg>
              notes
            </a>
            <a href="#papers">
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="M10 21H4V3h10l5 5v3M14 3v5h5M7 9h4M7 13h3M19 19l3 3" />
                <circle cx="16" cy="16" r="4" />
              </svg>
              past paper finder
            </a>
          </div>
          <a href="#study" className="session-link">
            {study.session ? "manage study session" : "start study session"}
          </a>
        </section>
      )}
      {tab === "countdown" && <ExamClock full />}
      {tab === "study" && (
        <section className="session-controls">
          {study.session ? (
            <p>{phase}</p>
          ) : (
            <div className="presets">
              {PRESETS.map(([focus, rest], i) => (
                <button
                  key={focus}
                  aria-pressed={study.preset === i}
                  onClick={() => study.setPreset(i)}
                >
                  {focus}/{rest}
                </button>
              ))}
            </div>
          )}
          <h1>{study.time}</h1>
          {!study.session && (
            <p>
              {PRESETS[study.preset][0]} min focus · {PRESETS[study.preset][1]}{" "}
              min break
            </p>
          )}
          <div>
            {study.session ? (
              <>
                <button onClick={study.pauseOrResume}>
                  {study.session.deadline ? "pause" : "resume"}
                </button>
                <button
                  onClick={() => {
                    study.end();
                    window.location.hash = "home";
                  }}
                >
                  end session
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  study.start();
                  window.location.hash = "home";
                }}
              >
                start
              </button>
            )}
          </div>
        </section>
      )}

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
