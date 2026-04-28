"use client";

import { createContext, useContext, useMemo, useState, type FormEvent, type ReactNode } from "react";

type LeadCaptureContextValue = {
  openLeadCapture: () => void;
};

const LeadCaptureContext = createContext<LeadCaptureContextValue | null>(null);

export function LeadCaptureProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mlgayqog", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Unable to submit");
      }

      form.reset();
      setIsSuccess(true);
    } catch {
      setSubmitError("Could not submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleClose() {
    setIsOpen(false);
    setIsSubmitting(false);
    setSubmitError(null);
    setIsSuccess(false);
  }

  const value = useMemo(
    () => ({
      openLeadCapture: () => setIsOpen(true)
    }),
    []
  );

  return (
    <LeadCaptureContext.Provider value={value}>
      {children}
      {isOpen ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(1,8,7,0.75)] px-4">
          <div className="w-full max-w-md rounded-2xl border border-[rgba(156,247,59,0.35)] bg-[#071412] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="section-kicker">Request Access</p>
                <h3 className="mt-2 text-2xl text-[var(--text-high)]">Join the Go Pro 2026 List</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close form"
                className="rounded-full border border-[rgba(156,247,59,0.3)] px-3 py-1 text-sm text-[var(--brand-teal-soft)]"
              >
                Close
              </button>
            </div>

            {isSuccess ? (
              <div className="rounded-xl border border-[rgba(139,219,54,0.35)] bg-[rgba(5,18,15,0.8)] px-4 py-5 text-center">
                <p className="text-lg font-semibold text-[var(--brand-teal-soft)]">Success!</p>
                <p className="mt-2 text-sm text-[var(--text-mid)]">
                  You are on the list. We will contact you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm text-[var(--text-mid)]">
                  Name
                  <input
                    required
                    name="name"
                    type="text"
                    className="mt-2 w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3 text-[var(--text-high)] placeholder:text-[var(--overlay-white-30)]"
                    placeholder="Your full name"
                  />
                </label>

                <label className="block text-sm text-[var(--text-mid)]">
                  Email
                  <input
                    required
                    name="email"
                    type="email"
                    className="mt-2 w-full rounded-xl border border-[rgba(139,219,54,0.36)] bg-[rgba(5,18,15,0.9)] px-4 py-3 text-[var(--text-high)] placeholder:text-[var(--overlay-white-30)]"
                    placeholder="you@example.com"
                  />
                </label>

                {submitError ? <p className="text-sm text-[#ff8d8d]">{submitError}</p> : null}

                <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </LeadCaptureContext.Provider>
  );
}

export function useLeadCapture() {
  const context = useContext(LeadCaptureContext);

  if (!context) {
    throw new Error("useLeadCapture must be used within LeadCaptureProvider");
  }

  return context;
}
