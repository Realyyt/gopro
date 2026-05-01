"use client";

import { useRef, useState, type FormEvent } from "react";

export default function ApplyPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const totalSteps = 10;

  function validateStep(step: number, form: HTMLFormElement) {
    const requiredFields = form.querySelectorAll<HTMLElement>(`[data-step="${step}"] [required]`);

    for (const field of requiredFields) {
      if (field instanceof HTMLInputElement) {
        if (field.type === "checkbox" && !field.checked) {
          setSubmitError("Please complete all required fields before continuing.");
          field.focus();
          return false;
        }
        if (field.type === "file" && (!field.files || field.files.length === 0)) {
          setSubmitError("Please complete all required fields before continuing.");
          field.focus();
          return false;
        }
        if (field.type !== "checkbox" && field.type !== "file" && !field.value.trim()) {
          setSubmitError("Please complete all required fields before continuing.");
          field.focus();
          return false;
        }
      }

      if (field instanceof HTMLSelectElement && !field.value.trim()) {
        setSubmitError("Please complete all required fields before continuing.");
        field.focus();
        return false;
      }

      if (field instanceof HTMLTextAreaElement && !field.value.trim()) {
        setSubmitError("Please complete all required fields before continuing.");
        field.focus();
        return false;
      }
    }

    return true;
  }

  function handleNext() {
    if (!formRef.current) return;
    setSubmitError(null);

    if (!validateStep(currentStep, formRef.current)) return;
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  }

  function handleBack() {
    setSubmitError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    if (!formRef.current) return;

    for (let step = 1; step <= totalSteps; step += 1) {
      if (!validateStep(step, formRef.current)) {
        setCurrentStep(step);
        return;
      }
    }

    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mlgayqog", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        let message = "Could not submit right now. Please try again.";
        try {
          const errorData = (await response.json()) as { errors?: Array<{ message?: string }> };
          const firstError = errorData?.errors?.[0]?.message;
          if (firstError) {
            message = firstError;
          }
        } catch {
          // Keep fallback message when response body isn't JSON.
        }
        throw new Error(message);
      }

      form.reset();
      setIsSuccess(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not submit right now. Please try again.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#020606] py-16 text-[var(--overlay-white-92)]">
      <section className="container mx-auto max-w-4xl">
        <div className="mb-8 rounded-3xl border border-[rgba(166,255,216,0.34)] bg-[linear-gradient(90deg,rgba(111,255,203,0.18),rgba(91,238,186,0.24),rgba(111,255,203,0.18))] px-7 py-7">
          <p className="section-kicker">Go PRO 2026</p>
          <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Player Application Form</h1>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--brand-teal-soft)]">
            Only selected players will move to the next stage.
          </p>
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[var(--text-mid)]">
              <span>Progress</span>
              <span>
                Step {currentStep} of {totalSteps}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[rgba(6,20,17,0.9)]">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,var(--brand-teal),var(--brand-teal-soft))] transition-all"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {isSuccess ? (
          <div className="glass-panel rounded-2xl p-8 text-center">
            <p className="text-2xl text-[var(--brand-teal-soft)]">Application received.</p>
            <p className="mt-3 text-[var(--text-mid)]">
              You are now in the Go PRO 2026 assessment pool. Our team will review your profile
              and get back to you shortly.
            </p>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
            <input type="hidden" name="_subject" value="Go PRO 2026 Player Application" />

            <div data-step={1} className={`${currentStep === 1 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 1: Basic Information</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input required name="full_name" placeholder="Full Name" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <input required type="email" name="email" placeholder="Email Address" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <input required name="phone" placeholder="Phone Number (WhatsApp preferred)" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <label className="block text-sm text-[var(--text-mid)]">
                  DOB
                  <input
                    required
                    type="date"
                    name="date_of_birth"
                    className="mt-2 w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3"
                  />
                </label>
                <input required name="nationality" placeholder="Nationality" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <input required name="current_location" placeholder="Current Location (City, Country)" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
              </div>
            </div>

            <div data-step={2} className={`${currentStep === 2 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 2: Player Profile</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <select required name="primary_position" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3">
                  <option value="">Primary Position</option>
                  <option>Goalkeeper</option>
                  <option>Defender</option>
                  <option>Midfielder</option>
                  <option>Forward</option>
                </select>
                <input name="secondary_position" placeholder="Secondary Position (Optional)" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <select required name="preferred_foot" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3">
                  <option value="">Preferred Foot</option>
                  <option>Left</option>
                  <option>Right</option>
                  <option>Both</option>
                </select>
                <input required name="height" placeholder="Height" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <input required name="weight" placeholder="Weight" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3 md:col-span-2" />
              </div>
            </div>

            <div data-step={3} className={`${currentStep === 3 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 3: Experience</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input required name="current_club" placeholder="Current Club / Team (if any)" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <input name="previous_clubs" placeholder="Previous Clubs (Optional)" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <select required name="level_played" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3">
                  <option value="">Level Played</option>
                  <option>Amateur</option>
                  <option>Academy</option>
                  <option>Semi-Pro</option>
                  <option>Other</option>
                </select>
                <input required name="years_experience" placeholder="Years of Playing Experience" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
              </div>
            </div>

            <div data-step={4} className={`${currentStep === 4 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 4: Highlights &amp; Media</h2>
              <div className="mt-4 space-y-4">
                <input
                  required
                  name="video_link"
                  placeholder="Highlight Video Link (YouTube / Drive) - Required"
                  className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3"
                />
                <input name="full_match_footage" placeholder="Optional: Full Match Footage" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <p className="text-sm text-[var(--text-mid)]">Clear, recent footage increases your chances of selection.</p>
              </div>
            </div>

            <div data-step={5} className={`${currentStep === 5 ? "glass-panel rounded-2xl p-5 md:p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 5: Representation &amp; Eligibility</h2>
              <div className="mt-4 space-y-4">
                <label className="block space-y-2">
                  <span className="block text-sm leading-relaxed text-[var(--text-mid)]">
                    Are you currently under contract with a club?
                  </span>
                  <select
                    required
                    name="under_contract"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3.5 text-sm md:text-base"
                  >
                    <option value="">Select one</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    name="contract_club_name"
                    placeholder="If yes: Club Name"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3"
                  />
                  <input
                    name="contract_end_date"
                    placeholder="If yes: Contract End Date (if known)"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3"
                  />
                </div>
                <label className="block space-y-2">
                  <span className="block text-sm leading-relaxed text-[var(--text-mid)]">
                    Are you represented by an agent or agency?
                  </span>
                  <select
                    required
                    name="has_agent"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3.5 text-sm md:text-base"
                  >
                    <option value="">Select one</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    name="agent_name"
                    placeholder="If yes: Agent/Agency Name"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3"
                  />
                  <input
                    name="agent_contact"
                    placeholder="Contact Information (optional)"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3"
                  />
                </div>
                <label className="block space-y-2">
                  <span className="block text-sm leading-relaxed text-[var(--text-mid)]">
                    Who makes decisions regarding your football career?
                  </span>
                  <select
                    required
                    name="career_decision_maker"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3.5 text-sm md:text-base"
                  >
                    <option value="">Select one</option>
                    <option>I decide independently</option>
                    <option>My parent/guardian</option>
                    <option>My agent/representative</option>
                    <option>My club</option>
                  </select>
                </label>
                <label className="block space-y-2">
                  <span className="block text-sm leading-relaxed text-[var(--text-mid)]">
                    Are you available to participate in trials or opportunities if selected?
                  </span>
                  <select
                    required
                    name="available_for_trials"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3.5 text-sm md:text-base"
                  >
                    <option value="">Select one</option>
                    <option>Yes</option>
                    <option>No</option>
                    <option>Depends on current commitments</option>
                  </select>
                </label>
                <p className="text-sm text-[var(--text-mid)]">
                  Stratos respects all existing contracts and representations. Players under contract
                  or representation must have the appropriate consent before participating in
                  opportunities.
                </p>
                <label className="flex items-start gap-3 text-[var(--text-mid)]">
                  <input
                    required
                    type="checkbox"
                    name="eligibility_confirmation"
                    className="mt-1"
                  />
                  <span className="leading-relaxed break-words">
                    I confirm that the information provided is accurate and that I am eligible to
                    participate or will obtain necessary permissions.
                  </span>
                </label>
              </div>
            </div>

            <div data-step={6} className={`${currentStep === 6 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 6: Performance &amp; Readiness</h2>
              <div className="mt-4 space-y-4">
                <textarea required name="key_strengths" placeholder="What are your key strengths?" rows={3} className="w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <textarea required name="standout_reason" placeholder="What makes you stand out as a player?" rows={3} className="w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <textarea name="achievements" placeholder="Any achievements, awards, or recognition? (Optional)" rows={3} className="w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
              </div>
            </div>

            <div data-step={7} className={`${currentStep === 7 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 7: Goals &amp; Commitment</h2>
              <div className="mt-4 space-y-4">
                <textarea required name="goal_with_program" placeholder="What is your goal with Go PRO 2026?" rows={3} className="w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <div className="grid gap-4 md:grid-cols-2">
                  <select required name="ready_to_travel" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3">
                    <option value="">Ready to travel for trials?</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                  <select required name="passport_status" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3">
                    <option value="">Passport status</option>
                    <option>Yes</option>
                    <option>No</option>
                    <option>In progress</option>
                  </select>
                </div>
              </div>
            </div>

            <div data-step={8} className={`${currentStep === 8 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 8: Program Agreement</h2>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--brand-teal-soft)]">
                No invitation, no second payment.
              </p>
              <div className="mt-4 space-y-3 text-[var(--text-mid)]">
                <label className="flex gap-3">
                  <input required type="checkbox" name="agree_assessment_fee" />
                  <span>I understand the EUR50 assessment fee is required to process my application.</span>
                </label>
                <label className="flex gap-3">
                  <input required type="checkbox" name="agree_invitation_fee" />
                  <span>I understand the EUR200 fee is only required upon receiving an official invitation.</span>
                </label>
              </div>
            </div>

            <div data-step={9} className={`${currentStep === 9 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 9: Support &amp; Sponsorship</h2>
              <div className="mt-4 space-y-4">
                <label className="block space-y-2">
                  <span className="block text-sm leading-relaxed text-[var(--text-mid)]">
                    Would you require financial support if selected?
                  </span>
                  <select
                    required
                    name="needs_support"
                    className="w-full min-w-0 rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3.5 text-sm md:text-base"
                  >
                    <option value="">Select one</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </label>
                <textarea name="support_context" placeholder="Briefly explain your situation (Optional)" rows={3} className="w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <p className="text-sm text-[var(--text-mid)]">Stratos supports exceptional players based on merit.</p>
              </div>
            </div>

            <div data-step={10} className={`${currentStep === 10 ? "glass-panel rounded-2xl p-6" : "hidden"}`}>
              <h2 className="section-kicker">Section 10: Referral (Optional)</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input name="how_heard" placeholder="How did you hear about Go PRO 2026?" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
                <input name="referral_code" placeholder="Referral Code (if any)" className="rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3" />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {submitError ? <p className="text-sm text-[#ff8d8d]">{submitError}</p> : null}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="btn-secondary px-3 py-2 text-[10px] tracking-[0.08em] sm:px-[22px] sm:py-3 sm:text-xs sm:tracking-[0.12em] disabled:opacity-40"
                >
                  Back
                </button>
                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary px-3 py-2 text-[10px] tracking-[0.08em] sm:px-[22px] sm:py-3 sm:text-xs sm:tracking-[0.12em]"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn-primary px-3 py-2 text-[10px] leading-tight tracking-[0.08em] whitespace-normal text-center sm:px-[22px] sm:py-3 sm:text-xs sm:tracking-[0.12em]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Apply for Go PRO 2026"}
                  </button>
                )}
              </div>
            </div>
          </form>
        )}

        <div className="mt-10 rounded-2xl border border-[rgba(139,219,54,0.24)] bg-[rgba(8,22,18,0.6)] p-6">
          <h3 className="section-kicker">Strategic Insight</h3>
          <ul className="mt-3 space-y-2 text-[var(--text-mid)]">
            <li>• Filters serious players</li>
            <li>• Collects structured data (future asset)</li>
            <li>• Creates psychological commitment</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
