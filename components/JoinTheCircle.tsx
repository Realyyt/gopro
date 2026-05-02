"use client";

import { useLeadCapture } from "./LeadCaptureProvider";
import { useReveal } from "./useReveal";

const tiers = [
  {
    label: "PRO-LEVEL PLAYER",
    name: "Elite Pathway",
    originalPrice: "$500",
    discountedPrice: "$250",
    discount: "50% off",
    period: "per player / year",
    note: "Early access — limited spots",
    points: [
      "Verified credibility profile — clubs & scouts can trust it",
      "Featured placement across the scout & club network",
      "Sponsorship for exceptional players through our network",
      "Elite Pathway badge on your public profile",
      "Priority visibility in agent & club searches"
    ],
    cta: "Ready to go PRO in 2026? →"
  },
  {
    label: "AGENT / CLUB",
    name: "Team Access",
    originalPrice: "$5000",
    discountedPrice: "$2,000",
    discount: "60% off",
    period: "up to 10 players / year",
    note: "Save $500 vs individual pricing",
    points: [
      "All Elite Pathway benefits for every player on the roster",
      "Centralized dashboard — manage all profiles in one place",
      "Portfolio-level funding analytics & milestone tracking",
      "Dedicated onboarding support for your squad",
      "Agent/club badge visible to scouts on each player card"
    ],
    cta: "Register as a Team →",
    featured: true,
    footer: "Max 10 players · Additional players at $200/ea"
  }
];

export default function JoinTheCircle() {
  const { ref, visible } = useReveal();
  const { openLeadCapture } = useLeadCapture();

  return (
    <section ref={ref} className="section-space bg-[#09100f]">
      <div className={`container ${visible ? "animate-fade-up" : "opacity-0"}`}>
        <p className="section-kicker">Early Access Offers</p>
        <h2 className="section-title">
          JOIN THE CIRCLE
        </h2>
        <p className="mt-3 text-lg text-[var(--text-mid)]">
          Get early access to the Elite Pathway
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-stretch">
          {tiers.map((tier, idx) => (
            <article
              key={tier.label}
              className={`glass-panel flex h-full flex-col rounded-3xl p-8 pb-10 transition hover:-translate-y-1 hover:shadow-[0_12px_38px_rgba(156,247,59,0.2)] sm:p-10 ${
                tier.featured
                  ? "border-[rgba(86,229,188,0.58)]"
                  : ""
              } ${visible ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="mb-4 flex min-h-[28px] items-start">
                {tier.featured ? (
                  <p className="inline-flex rounded-full bg-[var(--teal-glow-10)] px-3 py-1 text-xs font-semibold text-[var(--brand-teal)]">
                    BEST VALUE
                  </p>
                ) : null}
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--brand-teal)]">
                {tier.label}
              </p>
              <h3 className="mt-3 text-[28px] text-[var(--overlay-white-92)]">{tier.name}</h3>
              <div className="mt-5 flex flex-wrap items-end gap-3">
                <span className="text-xl text-[#5B6A69] line-through">{tier.originalPrice}</span>
                <span className="rounded-full bg-[var(--teal-glow-20)] px-2 py-1 text-xs text-[var(--brand-teal)]">
                  {tier.discount}
                </span>
                <span className="text-4xl font-bold text-[var(--brand-teal)]">{tier.discountedPrice}</span>
              </div>
              <p className="mt-1 text-sm text-[var(--overlay-white-50)]">{tier.period}</p>
              <p className="mt-1 text-sm text-[var(--overlay-white-80)]">{tier.note}</p>
              <ul className="mt-6 space-y-3">
                {tier.points.map((point) => (
                  <li key={point} className="text-[15px] leading-8 text-[var(--overlay-white-80)]">
                    <span className="text-[var(--brand-teal)]">✓ </span>
                    {point}
                  </li>
                ))}
              </ul>
              <button aria-label={tier.cta} className="btn-primary mt-5 w-full shrink-0" onClick={openLeadCapture}>
                {tier.cta}
              </button>
              {tier.footer ? (
                <p className="mt-4 shrink-0 text-center text-xs text-[var(--overlay-white-30)]">{tier.footer}</p>
              ) : null}
              <div className="min-h-0 flex-1" aria-hidden />
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm italic text-[var(--overlay-white-30)]">
          &quot;Both tiers are early access — your spot is reserved, not charged, until launch.&quot;
        </p>
      </div>
    </section>
  );
}
