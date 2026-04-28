"use client";

import { useReveal } from "./useReveal";

const items = [
  {
    index: "01",
    title: "Platform — Career infrastructure for players",
    body: "Stratos gives players a verified credibility profile — stats, history, endorsements — that travels with them across clubs, trials, and transfers."
  },
  {
    index: "02",
    title: "Funding — Fan-powered, milestone-based",
    body: "Fans back players they believe in. Funds are held in escrow and released only when you hit defined milestones — protecting both sides."
  },
  {
    index: "03",
    title: "Connections — Direct access to clubs & scouts",
    body: "Your profile is placed across a network of clubs, academies, and licensed scouts actively looking for talent — without middlemen taking a cut."
  },
  {
    index: "04",
    title: "Geography — Built for the Global South",
    body: "Africa. South America. Southeast Asia. Where the talent density is highest and the infrastructure is thinnest — that's exactly where we operate."
  }
];

export default function WhatIsStratos() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="section-space relative overflow-hidden bg-[#0b1412]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(3,10,8,0.82) 0%, rgba(3,10,8,0.9) 100%), url("/Screenshot%202026-04-28%20at%201.59.42%E2%80%AFPM.png")',
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      <div className={`container relative ${visible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="rounded-3xl border border-[rgba(97,226,186,0.26)] bg-[rgba(4,16,13,0.68)] p-6 md:p-10 backdrop-blur-[3px]">
          <p className="section-kicker">What Is Stratos Football</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {items.map((item, idx) => (
            <article
              key={item.index}
              className={`glass-panel relative overflow-hidden rounded-2xl p-8 ${
                visible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <p className="absolute right-4 top-2 font-display text-7xl text-[#2fe2b8]/20">
                {item.index}
              </p>
              <h3 className="relative z-10 text-2xl font-medium text-[var(--overlay-white-92)]">
                {item.title}
              </h3>
              <p className="relative z-10 mt-4 text-base leading-8 text-[var(--text-mid)]">
                {item.body}
              </p>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
