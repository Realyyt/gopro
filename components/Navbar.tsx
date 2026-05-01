"use client";

import Image from "next/image";
import { useLeadCapture } from "./LeadCaptureProvider";

export default function Navbar() {
  const { openLeadCapture } = useLeadCapture();

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(122,219,192,0.18)] bg-[rgba(2,10,9,0.78)] backdrop-blur-[14px]">
      <div className="container flex h-[74px] items-center justify-between">
        <Image
          src="/stratoslogo-2.png"
          alt="Stratos logo"
          width={160}
          height={40}
          className="h-8 w-auto md:h-9"
          priority
        />
        <button
          aria-label="Request early access"
          className="btn-primary px-2.5 py-2 text-[9px] sm:px-5 sm:py-2.5 sm:text-[11px]"
          onClick={openLeadCapture}
        >
          <span className="sm:hidden">Early access</span>
          <span className="hidden sm:inline">Request early access</span>
        </button>
      </div>
    </nav>
  );
}
