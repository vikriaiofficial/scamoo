"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Microscope,
  ShieldAlert,
  LifeBuoy,
  User,
  Download,
  X,
} from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function MobileAppShell() {
  const pathname = usePathname();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(
        navigator.userAgent
      );
      setIsMobileDevice(mobileUa || window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // ignore SW registration errors in dev
      });
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  async function handleInstallClick() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
        setBannerDismissed(true);
      }
    } else {
      setGuideOpen(true);
    }
  }

  return (
    <>
      {/* Fixed Bottom Popup: Install Scamoo Mobile App (auto-appears on mobile devices) */}
      {isMobileDevice && !bannerDismissed && (
        <div className="md:hidden fixed bottom-20 inset-x-3 z-50 p-3.5 rounded-2xl bg-[#002B70] text-white flex items-center justify-between gap-2.5 shadow-[0_14px_40px_-8px_rgba(0,43,112,0.65)] border border-white/15">
          <div className="flex items-center gap-2.5 min-w-0">
            <Image
              src="/icon-192.png"
              alt="Scamoo App Icon"
              width={36}
              height={36}
              className="w-9 h-9 rounded-xl object-contain bg-[#FFFBF7] p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold truncate">
                Install Scamoo Mobile App
              </p>
              <p className="text-[10px] text-blue-200 truncate">
                1-Tap Scam Check • Works like a native app
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleInstallClick}
              className="px-3 py-1.5 rounded-full bg-[#FF7A00] text-white text-[11px] font-bold inline-flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              Install
            </button>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className="p-1 text-blue-200 hover:text-white"
              aria-label="Dismiss install banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Native Mobile Bottom App Tab Bar */}
      <nav
        aria-label="Mobile app bottom navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 px-2 py-1.5 shadow-[0_-8px_30px_-10px_rgba(0,0,0,0.12)]"
      >
        <div className="grid grid-cols-5 items-center">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold ${
              pathname === "/" ? "text-[#002B70]" : "text-slate-500"
            }`}
          >
            <Search className="w-5 h-5 mb-0.5" />
            <span>Scan</span>
          </Link>

          <Link
            href="/investigate"
            className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold ${
              pathname === "/investigate" ? "text-[#002B70]" : "text-slate-500"
            }`}
          >
            <Microscope className="w-5 h-5 mb-0.5" />
            <span>Ask</span>
          </Link>

          <Link
            href="/report"
            className="flex flex-col items-center justify-center -mt-4"
          >
            <span className="w-12 h-12 rounded-full bg-gradient-to-b from-[#FF8A50] to-[#FF5722] text-white flex items-center justify-center shadow-lg border-4 border-[#FFFBF7]">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-bold text-[#FF7A00] mt-0.5">
              Add Fraud
            </span>
          </Link>

          <Link
            href="/help"
            className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold ${
              pathname === "/help" ? "text-[#002B70]" : "text-slate-500"
            }`}
          >
            <LifeBuoy className="w-5 h-5 mb-0.5" />
            <span>1930</span>
          </Link>

          <Link
            href="/account"
            className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold ${
              pathname === "/account" ? "text-[#002B70]" : "text-slate-500"
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span>Account</span>
          </Link>
        </div>
      </nav>

      {/* Install Instructions Modal (for iOS Safari / browsers without prompt) */}
      {guideOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Image
                  src="/icon-192.png"
                  alt="Scamoo"
                  width={28}
                  height={28}
                  className="w-7 h-7 rounded-lg object-contain bg-[#FFFBF7] border border-slate-200 p-0.5"
                />
                <h3 className="font-bold text-slate-900">
                  Download Scamoo App (PWA)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
              <p>
                <strong>Android (Chrome):</strong> Tap the{" "}
                <strong>⋮ Menu</strong> in the top right →{" "}
                <strong>Install App / Add to Home screen</strong>.
              </p>
              <p>
                <strong>iPhone (Safari):</strong> Tap the{" "}
                <strong>Share icon</strong> at the bottom →{" "}
                <strong>Add to Home Screen</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full py-2.5 rounded-full bg-[#002B70] text-white text-xs font-bold"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
