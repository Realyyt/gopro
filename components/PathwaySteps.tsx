"use client";

import Image from "next/image";
import { useReveal } from "./useReveal";

const phases = [
  {
    label: "Step 1",
    title: "Assessment",
    points: [
      "Build your profile on Stratos platform",
      "Upload highlights and other credentials",
      "Pay EUR50 for assessment fee"
    ],
    goal: "We evaluate your readiness and potential for professional pathways"
  },
  {
    label: "Step 2",
    title: "Qualification",
    points: [
      "Profile reviewed by Stratos + scouting network",
      "Performance, consistency, and potential assessed",
      "Shortlisting of qualified players"
    ],
    goal: "Selected players receive an official qualification status",
    active: true
  },
  {
    label: "Step 3",
    title: "Invitation",
    points: [
      "Qualified players are matched with relevant clubs and academies",
      "Invitation letters issued for trials, showcases, or direct opportunities",
      "Pay EUR200 success-based access fee"
    ],
    goal: "You receive verified access to real opportunities"
  },
  {
    label: "Step 4",
    title: "Exposure & Trials",
    points: [
      "Participate in trials, showcases, or club evaluations",
      "Gain direct visibility with coaches, scouts, and decision-makers",
      "Potential pathway to signing or academy placement"
    ],
    goal: "Real-world opportunities to go PRO"
  }
];

export default function PathwaySteps() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="player-journey"
      ref={ref}
      className="scroll-mt-[90px] section-space bg-[radial-gradient(circle_at_12%_0%,rgba(152,255,213,0.14),transparent_36%),radial-gradient(circle_at_92%_20%,rgba(120,255,212,0.1),transparent_38%),#0b1613]"
    >
      <div className={`container ${visible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="mb-10 rounded-3xl border border-[rgba(166,255,216,0.34)] bg-[linear-gradient(90deg,rgba(111,255,203,0.18),rgba(91,238,186,0.24),rgba(111,255,203,0.18))] px-7 py-7 text-center md:px-10">
          <p className="font-display text-[clamp(0.875rem,3.4vw,1.75rem)] uppercase leading-tight tracking-[0.1em] text-[var(--overlay-white-92)]">
            PREPARE. GET DISCOVERED. GET YOUR CHANCE.
          </p>
          <p className="mt-3 font-display text-xs uppercase tracking-[0.14em] text-[var(--teal-glow-60)] sm:text-sm md:text-base">
            YOUR JOURNEY TO PRO STARTS HERE.
          </p>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--teal-glow-60)] sm:text-xs">
            Application deadline
          </p>
          <p className="mt-2 font-display text-lg font-semibold tracking-[0.06em] text-[#e8fff6] sm:text-xl md:text-2xl">
            June 14, 2026
          </p>
        </div>
        <div>
          <p className="section-kicker text-[var(--brand-teal-soft)]">PLAYER JOURNEY</p>
          <h2 className="section-title max-w-5xl text-left normal-case leading-tight text-[#e8fff6] md:text-[56px]">
            4 Steps to Your First PRO Trial:
          </h2>
          <p className="mt-4 max-w-5xl text-base leading-8 text-[#cbf4e4] md:text-lg">
            A structured pathway that helps players prepare, get discovered, and access real
            opportunities with clubs, academies, and scouts.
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
              <p className="font-display text-base uppercase tracking-[0.18em] text-[var(--teal-glow-60)] md:text-lg">
                Summer Transfer Window
              </p>
              <p className="mt-2 text-base font-medium leading-snug text-[#d8ffee] md:text-lg lg:text-xl">
                Opens: June 15, 2026 <span className="mx-2 text-[var(--brand-teal-soft)]">|</span>{" "}
                Closes: August 31, 2026
              </p>
            </div>
          </div>
        </div>

        <p className="mt-7 max-w-5xl text-sm uppercase tracking-[0.12em] text-[var(--brand-teal-soft)] md:text-base">
          PREPARE → GET DISCOVERED → GET YOUR CHANCE → TAKE YOUR SHOT
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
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
