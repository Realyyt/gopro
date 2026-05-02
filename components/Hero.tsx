"use client";

import Image from "next/image";
import { useLeadCapture } from "./LeadCaptureProvider";
import { useReveal } from "./useReveal";

export default function Hero() {
  const { ref, visible } = useReveal();
  const { openLeadCapture } = useLeadCapture();

  return (
    <section
      ref={ref}
      className={`relative flex min-h-screen items-center overflow-hidden pt-24 ${visible ? "animate-fade-up" : "opacity-0"}`}
    >
      <div className="neon-streak left-[-8%] top-[16%] h-6 w-[34%] rotate-[-16deg] bg-[linear-gradient(90deg,transparent,var(--brand-cyan),transparent)]" />
      <div className="neon-streak right-[-8%] top-[62%] h-6 w-[36%] rotate-[12deg] bg-[linear-gradient(90deg,transparent,var(--brand-teal),transparent)]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 90%, rgba(156,247,59,0.22) 0%, transparent 58%)",
          animation: "tealPulse 4s ease-in-out infinite"
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.76) 100%)"
        }}
      />

      <div className="container relative text-center">
        <p className="section-kicker text-xs italic md:text-sm">
          RISE ABOVE LIMITS…GO PRO WITH STRATOS
        </p>
        <h1 className="mt-5 font-display uppercase leading-[0.9] text-[64px] text-[var(--overlay-white-95)] md:text-[104px] xl:text-[132px]">
          GO PRO 2026
        </h1>

        <div className="relative mx-auto mt-4 h-[440px] w-full max-w-[980px] md:h-[620px]">
          <Image
            src="/image1.png"
            alt="Stratos player in action"
            fill
            className="object-contain drop-shadow-[0_26px_60px_rgba(0,0,0,0.75)]"
            priority
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button aria-label="Request early access" className="btn-primary" onClick={openLeadCapture}>
            Request Early Access
          </button>
          <a href="#player-journey" aria-label="See pathway details" className="btn-secondary">
            Explore Pathway
          </a>
        </div>

      </div>
    </section>
  );
}
