import ElitePath from "@/components/ElitePath";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import JoinTheCircle from "@/components/JoinTheCircle";
import Navbar from "@/components/Navbar";
import PathwaySteps from "@/components/PathwaySteps";
import WhatIsStratos from "@/components/WhatIsStratos";
//kk
export default function HomePage() {
  return (
    <main className="bg-[#020606] text-[var(--overlay-white-92)]">
      <Navbar />
      <Hero />
      <PathwaySteps />
      <ElitePath />
      <WhatIsStratos />
      <JoinTheCircle />
      <FAQ />
      <Footer />
    </main>
  );
}
