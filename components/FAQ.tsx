"use client";

import { useState } from "react";
import { useReveal } from "./useReveal";

const faqItems = [
  {
    question: "What is Go PRO 2026?",
    answer: [
      "Go PRO 2026 is Stratos' flagship pathway program designed to help players get real opportunities within the 2026 transfer window."
    ]
  },
  {
    question: "Is this open for all players?",
    answer: [
      "No.",
      "It's invite only and for players who meet all the requirements to play professional football."
    ]
  },
  {
    question: "Will Stratos guarantee I go PRO?",
    answer: [
      "No.",
      "But: We provide structured visibility, evaluation, and access to opportunities that significantly increase your chances."
    ]
  },
  {
    question: "What kind of opportunities can I expect?",
    bullets: ["Club trials", "Academy placements", "Scout exposure", "Showcases and evaluations"]
  },
  {
    question: "Why is there a fee?",
    answer: ["The fee supports:"],
    bullets: [
      "Professional assessment and review",
      "Platform infrastructure and visibility",
      "Coordination with clubs, scouts, and opportunities"
    ]
  },
  {
    question: "How much do I need to pay?",
    answer: ["The program is structured in two stages:"],
    bullets: [
      "EUR50 assessment fee - paid upon application to review your profile and evaluate your readiness",
      "EUR200 access fee - only paid if you receive an official invitation for a trial or opportunity"
    ],
    closing:
      "You only pay the second fee once a real opportunity is secured."
  },
  {
    question: "How much will it cost to cover my trials?",
    answer: ["The program fees cover:"],
    bullets: [
      "Player assessment and verification",
      "Platform visibility and exposure",
      "Coordination with clubs, scouts, and opportunities"
    ],
    closing:
      "Additional costs such as travel, accommodation, and logistics may vary depending on the opportunity and will be communicated upon acceptance for trials."
  },
  {
    question: "Is this global?",
    answer: ["Yes.", "Players from anywhere in the world can apply and be considered."]
  },
  {
    question: "When do opportunities happen?",
    answer: ["Opportunities are aligned with:"],
    bullets: ["Summer transfer window", "Winter transfer window"]
  },
  {
    question: "Do Stratos sponsor players?",
    answer: [
      "Yes.",
      "We support and sponsor exceptional players based on talent, helping them access trial opportunities regardless of financial barriers."
    ]
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal();

  function toggleItem(index: number) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section ref={ref} className="section-space bg-[#08110f]">
      <div className={`container ${visible ? "animate-fade-up" : "opacity-0"}`}>
        <p className="section-kicker">FAQ</p>
        <div className="mt-6 space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="glass-panel rounded-2xl transition hover:border-[var(--teal-glow-20)]"
              >
                <button
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  onClick={() => toggleItem(index)}
                  aria-label={`Toggle FAQ item: ${item.question}`}
                >
                  <span className="text-lg text-[var(--text-high)]">{item.question}</span>
                  <span className="ml-4 text-2xl text-[var(--brand-teal)]">{isOpen ? "−" : "+"}</span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{ maxHeight: isOpen ? "500px" : "0px" }}
                >
                  <div className="px-6 pb-6 text-base text-[var(--text-mid)]">
                    {item.answer?.map((paragraph) => (
                      <p key={paragraph} className="mt-2 first:mt-0">
                        {paragraph}
                      </p>
                    ))}

                    {item.bullets ? (
                      <ul className="mt-2 space-y-1">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>• {bullet}</li>
                        ))}
                      </ul>
                    ) : null}

                    {item.closing ? <p className="mt-3">{item.closing}</p> : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
