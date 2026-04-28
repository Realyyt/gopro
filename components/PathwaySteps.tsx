"use client";

import Image from "next/image";
import { useReveal } from "./useReveal";

const phases = [
  {
    label: "Phase 1: App",
    title: "Phase 1: Position (Now – Pre-Summer)",
    points: ["Build your player profile", "Upload highlights", "Get ranked and categorized"],
    goal: "Be visible before summer window"
  },
  {
    label: "Phase 2: Exposure (Summer Window: June–September)",
    title: "Phase 2: Exposure (Summer Window: June–September)",
    points: [
      "Featured player placements",
      "Scout discovery feed",
      "Increased visibility across regions"
    ],
    goal: "Get seen when clubs are actively recruiting",
    active: true
  },
  {
    label: "Phase 3: Reposition (Post-Summer)",
    title: "Phase 3: Reposition (Post-Summer)",
    points: ["Improve profile", "Add new performance data", "Optimize exposure"]
  }
];

export default function PathwaySteps() {
  const { ref, visible } = useReveal();

  return (
    <section
      ref={ref}
      className="section-space bg-[radial-gradient(circle_at_12%_0%,rgba(152,255,213,0.14),transparent_36%),radial-gradient(circle_at_92%_20%,rgba(120,255,212,0.1),transparent_38%),#0b1613]"
    >
      <div className={`container ${visible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="mb-10 rounded-3xl border border-[rgba(166,255,216,0.34)] bg-[linear-gradient(90deg,rgba(111,255,203,0.18),rgba(91,238,186,0.24),rgba(111,255,203,0.18))] px-7 py-7 text-center md:px-10">
          <p className="font-display text-xl uppercase tracking-[0.12em] text-[var(--overlay-white-92)] md:text-2xl">
            TRAIN. BELIEVE. GET SEEN. GET SIGNED.
          </p>
          <p className="mt-1 font-display text-xs uppercase tracking-[0.14em] text-[var(--teal-glow-60)] md:text-sm">
            YOUR JOURNEY TO PRO STARTS HERE.
          </p>
        </div>
        <div>
          <p className="section-kicker text-[var(--brand-teal-soft)]">PLAYER JOURNEY</p>
          <h2 className="section-title max-w-5xl text-left normal-case leading-tight text-[#e8fff6] md:text-[56px]">
            4 Step Pathway to Your First Professional Trial Opportunity:
          </h2>
          <p className="mt-4 max-w-5xl text-base leading-8 text-[#cbf4e4] md:text-lg">
            A structured pathway designed to help promising players get prepared, discovered, and
            signed in professional clubs and academies, aligned with global transfer windows.
          </p>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-[30px] border border-[rgba(157,255,217,0.42)] bg-[rgba(7,22,18,0.72)] shadow-[0_26px_70px_rgba(63,255,196,0.2)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(120,255,212,0.2),transparent_42%),radial-gradient(circle_at_90%_82%,rgba(141,255,210,0.18),transparent_44%)]" />
          <div className="relative h-[380px] w-full md:h-[640px]">
            <Image
              src="/image2.png"
              alt="Player journey visual"
              fill
              className="object-cover object-[center_18%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(5,16,13,0)_0%,rgba(5,16,13,0.86)_60%,rgba(5,16,13,0.97)_100%)] px-6 pb-6 pt-14 md:px-9 md:pb-8">
              <p className="font-display text-sm uppercase tracking-[0.18em] text-[var(--teal-glow-60)] md:text-base">
                Summer Transfer Window
              </p>
              <p className="mt-1 text-sm text-[#d8ffee] md:text-base">
                Opens: June 15, 2026 <span className="mx-2 text-[var(--brand-teal-soft)]">|</span>{" "}
                Closes: August 31, 2026
              </p>
            </div>
          </div>
        </div>

        <p className="mt-7 max-w-5xl text-sm uppercase tracking-[0.12em] text-[var(--brand-teal-soft)] md:text-base">
          DEVELOP YOUR GAME → UPLOAD YOUR HIGHLIGHTS → GET DISCOVERED GLOBALLY → OPPORTUNITIES
          OPEN DOORS
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {phases.map((phase, idx) => (
            <article
              key={phase.title}
              className={`rounded-2xl border p-7 transition ${
                phase.active
                  ? "border-[rgba(150,255,214,0.75)] bg-[linear-gradient(180deg,rgba(132,255,207,0.18),rgba(96,242,183,0.12))] shadow-[0_16px_36px_rgba(138,255,215,0.2)]"
                  : "border-[rgba(141,255,210,0.3)] bg-[rgba(12,33,27,0.72)]"
              } ${visible ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--brand-teal-soft)]">
                {phase.label}
              </p>
              <h3 className="mt-3 text-xl text-[#f2fff8]">{phase.title}</h3>
              <ul className="mt-4 space-y-2 text-[#cbf3e4]">
                {phase.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
              {phase.goal ? (
                <p className="mt-4 font-semibold text-[var(--brand-teal-soft)]">👉 Goal: {phase.goal}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
