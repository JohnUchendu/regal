import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "The REGAL SS 2025 lookbook — 24 looks from our latest ready-to-wear and bespoke collection. Explore the campaign.",
  alternates: { canonical: "/lookbook" },
  openGraph: {
    title: "Lookbook SS 2025 | REGAL",
    description:
      "24 campaign looks from the REGAL Spring/Summer 2025 collection. Ready-to-wear, bespoke, and accessories.",
    url: "/lookbook",
  },
};

const looks = [
  { num: "01", title: "The Arrival Gown", tags: "Bespoke · SS 2025", bg: "bg-gradient-to-br from-[#1c0e10] to-[#3d1520]" },
  { num: "02", title: "Power Suit — Oxblood", tags: "Ready-to-Wear · SS 2025", bg: "bg-gradient-to-br from-[#0f0f0e] to-[#2a2820]" },
  { num: "03", title: "Midnight Co-ord", tags: "Ready-to-Wear · SS 2025", bg: "bg-gradient-to-br from-[#0e1010] to-[#1e2a22]" },
  { num: "04", title: "Statement Accessories", tags: "Accessories · SS 2025", bg: "bg-gradient-to-br from-[#100e12] to-[#221828]" },
  { num: "05", title: "The Bespoke Edit", tags: "Bespoke · SS 2025", bg: "bg-gradient-to-br from-[#14100e] to-[#2a2018]" },
  { num: "06", title: "Evening Drape", tags: "Ready-to-Wear · SS 2025", bg: "bg-gradient-to-br from-[#0f0f1a] to-[#1e1e3d]" },
  { num: "07", title: "Lagos Street Edit", tags: "Ready-to-Wear · SS 2025", bg: "bg-gradient-to-br from-[#1a100f] to-[#3d1c18]" },
  { num: "08", title: "The Crimson Wrap", tags: "Bespoke · SS 2025", bg: "bg-gradient-to-br from-[#1a0b0c] to-[#4a0f12]" },
  { num: "09", title: "Structured Blazer", tags: "Ready-to-Wear · SS 2025", bg: "bg-gradient-to-br from-[#101410] to-[#1e2a1e]" },
  { num: "10", title: "Accessories Edit I", tags: "Accessories · SS 2025", bg: "bg-gradient-to-br from-[#181010] to-[#361a18]" },
  { num: "11", title: "The Ivory Column", tags: "Bespoke · SS 2025", bg: "bg-gradient-to-br from-[#1a1a18] to-[#2e2e28]" },
  { num: "12", title: "Final Look", tags: "Ready-to-Wear · SS 2025", bg: "bg-gradient-to-br from-[#12100f] to-[#2a2218]" },
];

export default function LookbookPage() {
  return (
    <div className="pt-[var(--nav-h)]" style={{ background: "var(--cream)", minHeight: "100vh" }}>
      <div className="max-w-[1400px] mx-auto px-16 py-20">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-20 gap-8">
          <div>
            <SectionLabel text="SS 2025 Campaign" />
            <h1
              className="font-serif font-light leading-none"
              style={{ fontSize: "clamp(52px, 6vw, 80px)" }}
            >
              The<br />
              <em className="italic" style={{ color: "var(--oxblood)" }}>Lookbook</em>
            </h1>
          </div>
          <div className="text-right">
            <span
              className="inline-block px-5 py-2 border mb-4 font-light text-[10px] tracking-[0.3em] uppercase"
              style={{ borderColor: "var(--oxblood)", color: "var(--oxblood)" }}
            >
              Spring / Summer 2025
            </span>
            <p className="font-light text-[13px]" style={{ color: "var(--text-gray)" }}>
              24 Looks
            </p>
          </div>
        </div>

        {/* Hero look — featured */}
        <div
          className="look-card relative overflow-hidden mb-[3px] flex items-end"
          style={{ minHeight: "70vh", background: "linear-gradient(135deg, #1c0e10 0%, #3d1520 100%)" }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="font-serif text-[160px] font-light leading-none" style={{ color: "rgba(255,255,255,0.04)" }}>01</span>
            <span className="font-light text-[9px] tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.1)" }}>
              Campaign photo
            </span>
          </div>
          <div className="look-hover-bg absolute inset-0 flex items-end p-12">
            <div className="look-info">
              <p className="font-serif text-base italic mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>Look 01</p>
              <p className="font-sans text-2xl text-white font-light tracking-wide mb-1">The Arrival Gown</p>
              <p className="font-light text-xs tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>Bespoke · SS 2025</p>
            </div>
          </div>
        </div>

        {/* Grid of remaining looks */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-[3px] mb-20">
          {looks.slice(1).map(({ num, title, tags, bg }) => (
            <div
              key={num}
              className={`look-card relative overflow-hidden ${bg}`}
              style={{ minHeight: "360px" }}
            >
              <div className="flex flex-col items-center justify-center h-full gap-3 py-12">
                <span className="font-serif text-6xl font-light leading-none" style={{ color: "rgba(255,255,255,0.06)" }}>
                  {num}
                </span>
                <span className="font-light text-[9px] tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.1)" }}>
                  Campaign photo
                </span>
              </div>
              <div className="look-hover-bg absolute inset-0 flex items-end p-6">
                <div className="look-info">
                  <p className="font-serif text-sm italic mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                    Look {num}
                  </p>
                  <p className="font-sans text-base text-white tracking-wide mb-0.5">{title}</p>
                  <p className="font-light text-[9px] tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>
                    {tags}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bespoke CTA */}
        <div className="text-center py-20 border-t" style={{ borderColor: "var(--warm-gray)" }}>
          <p className="font-light text-[10px] tracking-[0.35em] uppercase mb-6" style={{ color: "var(--oxblood)" }}>
            Atelier Service
          </p>
          <h2
            className="font-serif font-light leading-tight mb-6"
            style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
          >
            Love what you see?<br />
            <em className="italic" style={{ color: "var(--oxblood)" }}>Make it yours.</em>
          </h2>
          <p className="font-light text-sm leading-[2] max-w-md mx-auto mb-10" style={{ color: "var(--text-gray)" }}>
            Any piece from our lookbook can be adapted for bespoke commission — tailored to your exact measurements and vision.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-[18px] font-light text-[11px] tracking-[0.3em] uppercase text-white transition-all duration-300"
            style={{ background: "var(--oxblood)", cursor: "none" }}
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
