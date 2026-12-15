import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function MooAiMascotSvg() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-40 h-auto mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Moo AI waving mascot"
    >
      {/* Speech text */}
      <text
        x="16"
        y="30"
        fill="#475569"
        fontSize="10"
        fontWeight="600"
        fontFamily="sans-serif"
        transform="rotate(-8 16 30)"
      >
        Spot scams before
      </text>
      <text
        x="22"
        y="42"
        fill="#475569"
        fontSize="10"
        fontWeight="600"
        fontFamily="sans-serif"
        transform="rotate(-8 22 42)"
      >
        you pay!
      </text>

      {/* Hi Bubble */}
      <rect
        x="128"
        y="16"
        width="34"
        height="22"
        rx="6"
        fill="#FFFFFF"
        stroke="#002B70"
        strokeWidth="2"
      />
      <text
        x="139"
        y="31"
        fill="#002B70"
        fontSize="11"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        Hi
      </text>

      {/* Mascot Shadow */}
      <ellipse cx="95" cy="108" rx="22" ry="5" fill="#E2E8F0" />

      {/* Mascot Body */}
      <rect
        x="77"
        y="70"
        width="36"
        height="28"
        rx="8"
        fill="#002B70"
      />
      <rect x="85" y="77" width="20" height="12" rx="4" fill="#FF7A00" />

      {/* Waving Arm */}
      <path
        d="M113 78L128 62"
        stroke="#002B70"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="130" cy="60" r="4" fill="#FF7A00" />

      {/* Left Arm */}
      <path
        d="M77 78L67 88"
        stroke="#002B70"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Head */}
      <rect
        x="73"
        y="38"
        width="44"
        height="30"
        rx="10"
        fill="#FFFFFF"
        stroke="#002B70"
        strokeWidth="3"
      />
      {/* Visor */}
      <rect x="80" y="46" width="30" height="14" rx="5" fill="#002B70" />
      <circle cx="89" cy="53" r="2.5" fill="#FF7A00" />
      <circle cx="101" cy="53" r="2.5" fill="#FF7A00" />

      {/* Antenna */}
      <line x1="95" y1="38" x2="95" y2="29" stroke="#002B70" strokeWidth="2.5" />
      <circle cx="95" cy="27" r="3.5" fill="#FF7A00" />
    </svg>
  );
}

function FooterPanoramicVector() {
  return (
    <svg
      viewBox="0 0 1440 230"
      className="w-full h-auto block"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Scamoo cyber-safety floating islands vector illustration"
    >
      {/* Distant silhouette hills */}
      <path
        d="M0 190 Q180 140 360 185 T740 175 T1120 185 T1440 165 L1440 230 L0 230 Z"
        fill="#F1ECE1"
      />

      {/* Left Main Cyber Fortress Island */}
      <g>
        <path
          d="M120 155 L480 155 L440 195 L380 218 L240 222 L155 190 Z"
          fill="#002B70"
        />
        <path
          d="M120 155 L480 155 L455 170 L145 170 Z"
          fill="#1E40AF"
          opacity="0.6"
        />
        {/* Shield Archway */}
        <rect x="210" y="95" width="76" height="60" rx="8" fill="#001D4D" />
        <path
          d="M232 155 V120 C232 110 264 110 264 120 V155 Z"
          fill="#FFFBF7"
        />
        {/* Glowing Orange Nodes */}
        <circle cx="248" cy="82" r="7" fill="#FF7A00" />
        <rect x="175" y="130" width="18" height="25" rx="4" fill="#FF7A00" />
        {/* Stylized Tree */}
        <rect x="342" y="102" width="12" height="53" rx="3" fill="#001D4D" />
        <circle cx="348" cy="88" r="28" fill="#FF7A00" opacity="0.9" />
        <circle cx="326" cy="98" r="18" fill="#FF8A50" />
        <circle cx="370" cy="96" r="16" fill="#E66D00" />
        {/* Floating Mini Left Island */}
        <path d="M24 182 L105 182 L88 205 L40 205 Z" fill="#002B70" />
        <circle cx="64" cy="166" r="16" fill="#FF7A00" opacity="0.85" />
      </g>

      {/* Glowing Data Stream Connecting Islands */}
      <path
        d="M475 135 C610 95, 720 140, 845 100"
        stroke="#FF7A00"
        strokeWidth="2.5"
        strokeDasharray="6 7"
      />
      <circle cx="570" cy="116" r="5" fill="#FF7A00" />
      <circle cx="705" cy="122" r="4" fill="#002B70" />
      <circle cx="795" cy="110" r="5" fill="#FF7A00" />

      {/* Center-Right Tall Cyber Tower Island */}
      <g>
        <path
          d="M830 120 L1045 120 L995 170 L935 198 L870 168 Z"
          fill="#002B70"
        />
        <rect x="926" y="34" width="20" height="86" rx="4" fill="#001D4D" />
        <rect x="900" y="64" width="20" height="56" rx="4" fill="#1E40AF" />
        <rect x="952" y="72" width="18" height="48" rx="4" fill="#1E40AF" />
        <circle cx="936" cy="26" r="9" fill="#FF7A00" />
        <circle cx="936" cy="26" r="16" stroke="#FF7A00" strokeOpacity="0.35" strokeWidth="2" />
        {/* Small Floating Island Above */}
        <path d="M775 56 L845 56 L825 76 L790 76 Z" fill="#002B70" opacity="0.85" />
        <circle cx="810" cy="42" r="12" fill="#FF7A00" opacity="0.85" />
      </g>

      {/* Far-Right Shield Spire Island */}
      <g>
        <path
          d="M1195 135 L1380 135 L1340 175 L1285 195 L1235 172 Z"
          fill="#002B70"
        />
        <rect x="1276" y="65" width="22" height="70" rx="5" fill="#001D4D" />
        <path
          d="M1287 42 L1305 50 V63 C1305 72 1297 79 1287 83 C1277 79 1269 72 1269 63 V50 L1287 42Z"
          fill="#FF7A00"
        />
        {/* Small Lower Island */}
        <path d="M1075 162 L1175 162 L1145 190 L1100 190 Z" fill="#1E40AF" opacity="0.8" />
        <circle cx="1125" cy="148" r="14" fill="#FF7A00" opacity="0.8" />
      </g>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#FFFBF7] border-t border-orange-100/80 text-slate-700 pt-14 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Brand, Contact, Socials, Copyright */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/scamoo-logo.png"
                alt="Scamoo Logo"
                width={175}
                height={26}
                className="h-6 w-auto object-contain"
              />
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs">
              We build AI-powered scam detection and community proof so online
              buyers can verify links, stores, and services before paying.
            </p>

            <div className="space-y-1.5 text-xs text-slate-500">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#002B70]" />
                <span>support@scamoo.in</span>
              </p>
            </div>

            {/* Social Connect Icons (proper brand SVGs) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { label: "Instagram", icon: InstagramIcon, href: "#top" },
                { label: "Facebook", icon: FacebookIcon, href: "#top" },
                { label: "YouTube", icon: YouTubeIcon, href: "#top" },
                { label: "X", icon: XIcon, href: "/" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.label}
                    href={s.href}
                    title={s.label}
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg bg-[#002B70] hover:bg-[#FF7A00] text-white flex items-center justify-center transition-colors shadow-xs"
                  >
                    <Icon />
                  </Link>
                );
              })}
            </div>

            <p className="text-[11px] text-slate-400 pt-2">
              © 2026 Scamoo. All rights reserved.
            </p>
          </div>

          {/* Center Mascot */}
          <div className="lg:col-span-3 flex items-center justify-center py-2 lg:pt-8">
            <MooAiMascotSvg />
          </div>

          {/* Right 2x2 Link Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#002B70] mb-3">
                Quick Actions
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link href="/" className="hover:text-[#FF7A00] transition-colors">
                    Universal Scan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/report"
                    className="hover:text-[#FF7A00] transition-colors"
                  >
                    Add Fraud (Moo AI)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/investigate"
                    className="hover:text-[#FF7A00] transition-colors"
                  >
                    Ask Scamoo Lab
                  </Link>
                </li>
                <li>
                  <Link
                    href="/help"
                    className="hover:text-[#FF7A00] transition-colors"
                  >
                    1930 Recovery Kit
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#002B70] mb-3">
                Platform
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link href="/#top" className="hover:text-[#FF7A00] transition-colors">
                    Link &amp; APK Check
                  </Link>
                </li>
                <li>
                  <Link href="/#top" className="hover:text-[#FF7A00] transition-colors">
                    UPI &amp; Phone Check
                  </Link>
                </li>
                <li>
                  <Link href="/#top" className="hover:text-[#FF7A00] transition-colors">
                    Screenshot AI
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="hover:text-[#FF7A00] transition-colors"
                  >
                    Support / Donation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#002B70] mb-3">
                Company
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link href="/about" className="hover:text-[#FF7A00] transition-colors">
                    About Scamoo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#benefits"
                    className="hover:text-[#FF7A00] transition-colors"
                  >
                    Benefits of Scamoo
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#002B70] mb-3">
                Legal &amp; Help
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link
                    href="/help"
                    className="hover:text-[#FF7A00] transition-colors"
                  >
                    1930 Helpline
                  </Link>
                </li>
                <li>
                  <Link href="/trust-pledge" className="hover:text-[#FF7A00] transition-colors">
                    Zero Pay-to-Delete
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#FF7A00] transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[#FF7A00] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Panoramic Vector Landscape */}
      <div className="w-full mt-6">
        <FooterPanoramicVector />
      </div>
    </footer>
  );
}
