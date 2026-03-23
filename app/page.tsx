import type { Metadata } from "next";
import Link from "next/link";
import Ticker from "@/components/Ticker";
import SectionLabel from "@/components/SectionLabel";
import CollectionCard from "@/components/CollectionCard";

export const metadata: Metadata = {
  title: "REGAL — House of Fashion | ",
  description:
    "REGAL is a London-born fashion house crafting ready-to-wear, bespoke tailoring, and accessories for extraordinary women. New season now.",
  alternates: { canonical: "/" },
};

const heroCollections = [
  {
    season: "SS 2025",
    title: "Reign",
    titleItalic: "Scarlet",
    italicFirst: true,
    desc: "Ready-to-Wear · 24 Pieces",
    bgClass: "bg-gradient-to-br from-[#1a0d0f] via-[#2d1218] to-[#4a1520]",
  },
  {
    season: "AW 2024",
    title: "Dark",
    titleItalic: "Opulence",
    desc: "Bespoke · 12 Pieces",
    bgClass: "bg-gradient-to-br from-[#0d0f0a] via-[#1a1c15] to-[#252820]",
  },
  {
    season: "AW 2024",
    title: "Midnight",
    titleItalic: "Lagos",
    italicFirst: true,
    desc: "Accessories · 18 Pieces",
    bgClass: "bg-gradient-to-br from-[#0f0d1a] via-[#180f2d] to-[#22154a]",
  },
];

const lookItems = [
  { num: "01", title: "The Arrival Gown", bg: "bg-gradient-to-br from-[#1c0e10] to-[#3d1520]", span: "row-span-2" },
  { num: "02", title: "Power Suit — Oxblood", bg: "bg-gradient-to-br from-[#0f0f0e] to-[#2a2820]", span: "" },
  { num: "03", title: "Midnight Co-ord", bg: "bg-gradient-to-br from-[#0e1010] to-[#1e2a22]", span: "" },
  { num: "04", title: "Statement Accessories", bg: "bg-gradient-to-br from-[#100e12] to-[#221828]", span: "" },
  { num: "05", title: "The Bespoke Edit", bg: "bg-gradient-to-br from-[#14100e] to-[#2a2018]", span: "" },
];

const pressItems = [
  { pub: "Vogue Africa", quote: "\"A Port Harcourt brand with global ambitions and the craft to match.\"" },
  { pub: "Thisday Style", quote: "\"Rewriting what power dressing means for African women.\"" },
  { pub: "Guardian Life", quote: "\"Impeccable construction. Unapologetic silhouette.\"" },
  { pub: "ARISE", quote: "\"The brand every Lagos woman is watching.\"" },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ────────────────────────────────── */}
      <section className="grid md:grid-cols-2 h-screen overflow-hidden">
        {/* Left — dark */}
        <div
          className="relative flex flex-col justify-end px-16 py-20"
          style={{ background: "var(--dark)" }}
        >
          {/* subtle radial pattern */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='80' fill='none' stroke='%236B0F1A' stroke-width='0.3' opacity='0.4'/%3E%3Ccircle cx='100' cy='100' r='60' fill='none' stroke='%236B0F1A' stroke-width='0.3' opacity='0.3'/%3E%3Ccircle cx='100' cy='100' r='40' fill='none' stroke='%236B0F1A' stroke-width='0.3' opacity='0.2'/%3E%3C/svg%3E")`,
              backgroundSize: "600px",
            }}
          />
          <div className="relative z-10 hero-animate">
            <p className="font-light text-[10px] tracking-[0.35em] uppercase text-oxblood-muted mb-6">
              House of Fashion · Port Harcourt, Nigeria
            </p>
            <h1
              className="font-serif font-light text-white leading-[0.9] mb-10"
              style={{ fontSize: "clamp(72px, 8vw, 108px)" }}
            >
              Wear<br />
              <em className="italic text-oxblood-muted">Power.</em>
            </h1>
            <p className="font-light text-[13px] tracking-wide text-mid-gray leading-[1.8] max-w-xs mb-14">
              Regal is a contemporary fashion house rooted in London, dressing
              the woman who commands every room she enters.
            </p>
            <Link
              href="/lookbook"
              className="hero-cta inline-flex items-center gap-4"
              style={{ cursor: "none" }}
            >
              <span className="font-light text-[11px] tracking-[0.25em] uppercase text-white hover:text-oxblood-muted transition-colors duration-300">
                Explore the Lookbook
              </span>
              <div className="cta-line" />
            </Link>
          </div>
          {/* Scroll indicator */}
          <div className="absolute bottom-12 left-16 flex flex-col items-center gap-3 z-10">
            <div
              className="scroll-pulse w-px h-[60px]"
              style={{ background: "rgba(107,15,26,0.6)" }}
            />
            <span
              className="font-light text-[9px] tracking-[0.3em] uppercase text-white/30"
              style={{ writingMode: "vertical-rl" }}
            >
              Scroll
            </span>
          </div>
        </div>

        {/* Right — campaign image placeholder */}
        <div className="hidden md:flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#2a1a1c] via-[#1a0d0f] to-[#3d1520]">
          <div className="border border-oxblood/40 w-[340px] h-[560px] flex flex-col items-center justify-center gap-3">
            <span className="font-serif text-sm italic text-white/20 tracking-wide">Campaign Image</span>
            <span className="font-light text-[9px] tracking-[0.2em] uppercase text-white/10">
              Replace with brand photo
            </span>
          </div>
          <span className="absolute bottom-12 right-12 font-light text-[9px] tracking-[0.25em] uppercase text-white/20">
            Photo
          </span>
        </div>
      </section>

      {/* ── TICKER ────────────────────────────────── */}
      <Ticker />

      {/* ── BRAND STATEMENT ────────────────────────── */}
      <section className="py-36" style={{ background: "var(--off-white)" }}>
        <div className="max-w-[900px] mx-auto px-16 text-center">
          <blockquote
            className="font-serif font-light leading-[1.2] text-regal mb-10"
            style={{ fontSize: "clamp(36px, 4.5vw, 62px)" }}
          >
            Crafted for the woman who knows her worth. Worn for the world
            that must <em className="italic text-oxblood">reckon</em> with her.
          </blockquote>
          <div className="w-px h-20 mx-auto mb-10" style={{ background: "var(--warm-gray)" }} />
          <p className="font-light text-[13px] tracking-wide text-text-gray leading-[2]">
            Born in London. Carried globally. Every piece a declaration.
          </p>
        </div>
      </section>

      {/* ── COLLECTIONS PREVIEW ──────────────────────── */}
      <section className="py-28">
        <div className="max-w-[1400px] mx-auto px-16">
          <SectionLabel text="Collections" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px]">
            {heroCollections.map((c, i) => (
              <CollectionCard key={i} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* ── LOOKBOOK PREVIEW ──────────────────────────── */}
      <section className="py-28" style={{ background: "var(--cream)" }}>
        <div className="max-w-[1400px] mx-auto px-16">
          {/* Header */}
          <div className="flex justify-between items-end mb-20">
            <h2
              className="font-serif font-light leading-none"
              style={{ fontSize: "clamp(48px, 5vw, 72px)" }}
            >
              The<br />
              <em className="italic text-oxblood">Lookbook</em>
            </h2>
            <div className="text-right">
              <span
                className="inline-block px-5 py-2 border mb-4 font-light text-[10px] tracking-[0.3em] uppercase"
                style={{ borderColor: "var(--oxblood)", color: "var(--oxblood)" }}
              >
                SS 2025 Campaign
              </span>
              <span className="block font-serif text-[13px] text-text-gray">24 Looks</span>
            </div>
          </div>

          {/* Gallery */}
          <div className="grid grid-cols-3 grid-rows-2 gap-[3px]" style={{ gridTemplateColumns: "2fr 1fr 1fr" }}>
            {lookItems.map(({ num, title, bg, span }) => (
              <div
                key={num}
                className={`look-card relative overflow-hidden ${bg} ${span} ${num === "01" ? "min-h-[600px]" : "min-h-[280px]"}`}
              >
                <div className="flex flex-col items-center justify-center h-full gap-3 py-12">
                  <span className="font-serif text-6xl font-light text-white/[0.06] leading-none">{num}</span>
                  <span className="font-light text-[9px] tracking-[0.3em] uppercase text-white/[0.12]">
                    Campaign photo
                  </span>
                </div>
                {/* Hover */}
                <div className="look-hover-bg absolute inset-0 flex items-end p-6">
                  <div className="look-info">
                    <p className="font-serif text-[13px] italic text-white/60 mb-1">Look {num}</p>
                    <p className="font-sans text-sm text-white tracking-wide">{title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/lookbook"
              className="inline-flex items-center gap-4 px-12 py-[18px] border font-light text-[11px] tracking-[0.3em] uppercase transition-all duration-300 hover:bg-oxblood hover:text-white"
              style={{ borderColor: "var(--oxblood)", color: "var(--oxblood)", cursor: "none" }}
            >
              View Full Lookbook
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ──────────────────────────── */}
      <section style={{ background: "var(--dark)", color: "white" }} className="overflow-hidden">
        <div className="grid md:grid-cols-2">
          {/* Visual */}
          <div
            className="relative flex items-center justify-center min-h-[400px] md:min-h-0 overflow-hidden"
            style={{ background: "var(--oxblood-dark)" }}
          >
            <div className="absolute w-[500px] h-[500px] rounded-full border border-white/[0.04] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute w-[300px] h-[300px] rounded-full border border-white/[0.06] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <p
              className="font-serif font-light text-white/[0.04] leading-none absolute select-none"
              style={{ fontSize: "200px" }}
            >
              2020
            </p>
            <p className="relative font-serif text-xl font-light italic text-white/50">Regal Official</p>
          </div>

          {/* Content */}
          <div className="px-20 py-24 flex flex-col justify-center">
            <SectionLabel text="Our Story" light />
            <h2
              className="font-serif font-light leading-[1.1] mb-10"
              style={{ fontSize: "clamp(42px, 4vw, 58px)" }}
            >
              Fashion as an act of{" "}
              <em className="italic text-oxblood-muted">sovereignty.</em>
            </h2>
            <p className="font-light text-sm leading-[2] text-white/50 max-w-[440px] mb-6">
              Regal was born from a simple conviction — that African women deserve clothes as
              bold, complex, and extraordinary as they are. Each collection is a statement of
              identity, crafted with intention.
            </p>
            <p className="font-light text-sm leading-[2] text-white/50 max-w-[440px] mb-14">
              We design for the executive. The creative. The woman arriving — and making them remember.
            </p>
            <Link
              href="/about"
              className="inline-flex self-start items-center gap-4 px-12 py-[18px] border border-white/50 font-light text-[11px] tracking-[0.3em] uppercase text-white hover:bg-white/10 hover:border-white/80 transition-all duration-300"
              style={{ cursor: "none" }}
            >
              Read Our Story
            </Link>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-10 mt-16 pt-16 border-t border-white/[0.08]">
              {[["5+", "Years of craft"], ["6", "Collections"], ["3", "Continents"]].map(([n, l]) => (
                <div key={l}>
                  <span className="font-serif text-[42px] font-light block leading-none mb-2" style={{ color: "var(--oxblood-muted)" }}>
                    {n}
                  </span>
                  <span className="font-light text-[10px] tracking-[0.25em] uppercase text-white/30">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRESS SNIPPET ──────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-16">
          <SectionLabel text="As Seen In" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] border border-warm-gray" style={{ background: "var(--warm-gray)" }}>
            {pressItems.map(({ pub, quote }) => (
              <div
                key={pub}
                className="press-grid-item bg-white px-10 py-12 text-center hover:bg-oxblood-pale transition-colors duration-300"
              >
                <p className="press-pub-name font-serif text-xl font-light italic text-mid-gray mb-4">
                  {pub}
                </p>
                <p className="font-light text-xs leading-[1.8] text-text-gray tracking-wide">
                  {quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BESPOKE CTA ──────────────────────────────── */}
      <section className="py-40 relative overflow-hidden" style={{ background: "var(--oxblood)" }}>
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "240px",
            fontWeight: 300,
            color: "rgba(255,255,255,0.04)",
            letterSpacing: "0.1em",
            whiteSpace: "nowrap",
          }}
        >
          BESPOKE
        </div>
        <div className="relative text-center max-w-[800px] mx-auto px-16">
          <p className="font-light text-[10px] tracking-[0.4em] uppercase text-white/50 mb-8">
            Atelier Service
          </p>
          <h2
            className="font-serif font-light text-white leading-[1.1] mb-8"
            style={{ fontSize: "clamp(48px, 5.5vw, 72px)" }}
          >
            Something made<br />
            <em className="italic">only for you.</em>
          </h2>
          <p className="font-light text-sm leading-[2] text-white/65 max-w-xl mx-auto mb-14">
            Our bespoke atelier crafts one-of-a-kind pieces to your exact measurements, vision,
            and occasion. From consultation to final fitting — an experience as refined as the
            garment itself.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-[18px] border border-white/50 font-light text-[11px] tracking-[0.3em] uppercase text-white hover:bg-white/10 hover:border-white/80 transition-all duration-300"
            style={{ cursor: "none" }}
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
