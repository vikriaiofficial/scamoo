import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ScrollStorySections } from "@/components/ScrollStorySections";
import { HomeTrustSections } from "@/components/HomeTrustSections";

export default function HomePage() {
  return (
    <div id="top" className="relative overflow-hidden bg-[#FFFBF7]">
      <HeroSection />

      <ScrollStorySections />

      <HomeTrustSections />

      {/* Fixed Bottom-Right Floating Add Fraud Button (Desktop) */}
      <Link
        href="/report"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-50 items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#FF8A50] to-[#FF5722] hover:brightness-105 text-white text-sm font-bold shadow-[0_12px_30px_-6px_rgba(255,87,34,0.6)] hover:scale-105 transition-all"
      >
        <ShieldAlert className="w-5 h-5" />
        <span>Add Fraud</span>
      </Link>
    </div>
  );
}
