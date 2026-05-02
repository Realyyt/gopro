"use client";

import { useCountUp } from "./useCountUp";
import { useReveal } from "./useReveal";

export default function ElitePath() {
  const { ref, visible } = useReveal();
  const countClubs = useCountUp(13, visible);
  const countCoaches = useCountUp(21, visible);
  const countPlayers = useCountUp(30, visible);
  const countRegions = useCountUp(5, visible);

  const stats = [
    [`${countClubs}+`, "Partner clubs & academies"],
    [`${countCoaches}+`, "Coaches, scouts and agents"],
    [`${countPlayers}+`, "Limited access to players"],
    [`${countRegions}+`, "Regions across 2 continents"]
  ] as const;

  return (
    <section ref={ref} className="section-space relative overflow-hidden bg-[#07100e]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(3,10,8,0.78) 0%, rgba(3,10,8,0.84) 100%), url("/image1.png")',
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      <div className={`container relative ${visible ? "animate-fade-up" : "opacity-0"}`}>
        <p className="section-kicker">Elite Path — Early Access</p>
        <h2 className="section-title mt-2 normal-case leading-tight md:text-[66px]">
          Your talent deserves a platform.
        </h2>
        <p className="section-lead mt-4 max-w-3xl">
          Stratos Football connects promising players directly to clubs, academies, scouts, and fans who
          fund careers and not just watch them. Applying for “Go PRO” gives players early access.
        </p>
        <p className="mt-5 max-w-3xl font-display text-base uppercase leading-snug tracking-[0.08em] text-[var(--brand-teal-soft)] md:text-lg">
          Empowering Dreams from Streets to Stadiums. From Grassroots to Greatness.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label], idx) => (
            <div
              key={label}
              className={`glass-panel rounded-2xl p-6 ${visible ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <p
                className="font-mono text-5xl font-bold text-[var(--brand-teal)] md:text-[56px]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {value}
              </p>
              <p className="mt-2 text-sm text-[var(--overlay-white-50)]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
