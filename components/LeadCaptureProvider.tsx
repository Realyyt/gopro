"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";

type LeadCaptureContextValue = {
  openLeadCapture: () => void;
};

const LeadCaptureContext = createContext<LeadCaptureContextValue | null>(null);

export function LeadCaptureProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  const value = useMemo(
    () => ({
      openLeadCapture: () => router.push("/apply")
    }),
    [router]
  );

  return (
    <LeadCaptureContext.Provider value={value}>
      {children}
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
