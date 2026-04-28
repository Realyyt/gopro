"use client";

import { useState } from "react";
import { useReveal } from "./useReveal";

export default function FAQ() {
  const [open, setOpen] = useState(true);
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="section-space bg-[#08110f]">
      <div className={`container ${visible ? "animate-fade-up" : "opacity-0"}`}>
        <p className="section-kicker">FAQ</p>
        <div className="glass-panel mt-6 rounded-2xl transition hover:border-[var(--teal-glow-20)]">
          <button
            className="flex w-full items-center justify-between px-6 py-5 text-left"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle FAQ item"
          >
            <span className="text-lg text-[var(--text-high)]">What is Go PRO in 2026?</span>
            <span className="text-2xl text-[var(--brand-teal)]">{open ? "−" : "+"}</span>
          </button>
          <div
            className="overflow-hidden transition-all duration-300 ease-in-out"
            style={{ maxHeight: open ? "220px" : "0px" }}
          >
            <div className="px-6 pb-6 text-base text-[var(--text-mid)]">
              <p>South</p>
              <p className="mt-2 text-[var(--overlay-white-30)]">[Content coming soon]</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
