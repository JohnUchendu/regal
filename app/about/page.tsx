import type { Metadata } from "next";
import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind REGAL — a Lagos-born fashion house built on craft, identity, and distinction. Dressing extraordinary African women for the world.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | REGAL",
    description:
      "Born in Lagos. Carried globally. The story of REGAL — a fashion house built on craft, identity, and distinction.",
    url: "/about",
  },
};

const values = [
  {
    label: "Craft",
    body: "Every garment is constructed with precision, pattern, and purpose — never rushed, never compromised. We work with skilled artisans who share our obsession with the details that matter.",
  },
  {
    label: "Identity",
    body: "Our designs are rooted in African femininity — complex, layered, and unapologetically bold. We do not borrow from global trends. We set them.",
  },
  {
    label: "Distinction",
    body: "Regal is not for everyone. It is for the woman who understands that dressing with intention is an act of power. Our pieces are made to be remembered.",
  },
];

const milestones = [
  { year: "2020", event: "Regal founded in Victoria Island, Lagos" },
  { year: "2021", event: "Debut collection — The Origin — sells out in 72 hours" },
  { year: "2022", event: "First bespoke atelier service launched" },
  { year: "2023", event: "Featured in Vogue Africa's fashion power list" },
  { year: "2024", event: "Accessories line introduced; international orders open" },
  { year: "2025", event: "Scarlet Reign — our boldest collection to date" },
];

export default function AboutPage() {
  return (
    <div className="pt-[var(--nav-h)]" style={{ background: "var(--dark)", color: "white", minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <div className="max-w-[1400px] mx-auto px-16 py-24">
        <SectionLabel text="Brand Story" light />
        <h1
          className="font-serif font-light leading-none mb-24 max-w-3xl"
          style={{ fontSize: "clamp(52px, 6vw, 80px)" }}
        >
          The House of<br />
          <em className="italic" style={{ color: "var(--oxblood-muted)" }}>Regal</em>
        </h1>

        {/* Two-column intro */}
        <div className="grid md:grid-cols-2 gap-20 mb-28">
          <div>
            <p
              className="font-serif font-light italic leading-relaxed mb-10"
              style={{ fontSize: "22px", color: "rgba(255,255,255,0.7)" }}
            >
              &ldquo;We believe the clothes you wear are a conversation. Make yours unforgettable.&rdquo;
            </p>
            <p className="font-light text-sm leading-[2] mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
              Regal was founded with a single conviction: that women of extraordinary character
              deserve extraordinary clothing. We set out to build a fashion house rooted in
              Lagos — Africa&apos;s most dynamic creative city — and speaking to the world.
            </p>
            <p className="font-light text-sm leading-[2]" style={{ color: "rgba(255,255,255,0.5)" }}>
              Each collection begins with a mood, a woman, a moment. Our designers translate
              that into garments of rare precision — from the drape of a hand-selected fabric
              to the seam of a tailored lapel.
            </p>
          </div>
          <div>
            <p className="font-light text-sm leading-[2] mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
              Regal dresses executives and creatives, mothers and daughters, debutantes and
              disruptors. Our women have one thing in common: they do not ask for a seat at
              the table. They build their own.
            </p>
            <p className="font-light text-sm leading-[2] mb-14" style={{ color: "rgba(255,255,255,0.5)" }}>
              We offer three lines — ready-to-wear, an accessories range, and our celebrated
              bespoke atelier service for those who want something made solely for them.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-4 px-12 py-[18px] border border-white/50 font-light text-[11px] tracking-[0.3em] uppercase text-white hover:bg-white/10 transition-all duration-300"
              style={{ cursor: "none" }}
            >
              Book a Consultation
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-10 py-16 border-y" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          {[
            ["5+", "Years"],
            ["6", "Collections"],
            ["3", "Continents"],
            ["200+", "Bespoke pieces"],
            ["12", "Press features"],
            ["∞", "Statements made"],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <span
                className="font-serif text-4xl font-light block leading-none mb-2"
                style={{ color: "var(--oxblood-muted)" }}
              >
                {n}
              </span>
              <span className="font-light text-[10px] tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.25)" }}>
                {l}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── VALUES ── */}
      <div style={{ background: "var(--oxblood-dark)" }} className="py-28">
        <div className="max-w-[1400px] mx-auto px-16">
          <SectionLabel text="What We Stand For" light />
          <div className="grid md:grid-cols-3 gap-16">
            {values.map(({ label, body }) => (
              <div key={label}>
                <p
                  className="font-light text-[10px] tracking-[0.3em] uppercase mb-5"
                  style={{ color: "var(--oxblood-muted)" }}
                >
                  {label}
                </p>
                <p className="font-light text-sm leading-[2]" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TIMELINE ── */}
      <div className="max-w-[1400px] mx-auto px-16 py-28">
        <SectionLabel text="Milestones" light />
        <div className="max-w-2xl">
          {milestones.map(({ year, event }, i) => (
            <div
              key={year}
              className="flex gap-12 items-start pb-12"
              style={{ borderLeft: "1px solid rgba(255,255,255,0.08)", paddingLeft: "40px", marginLeft: "48px", position: "relative" }}
            >
              {/* dot */}
              <div
                className="absolute rounded-full"
                style={{
                  width: "9px",
                  height: "9px",
                  background: i === milestones.length - 1 ? "var(--oxblood)" : "rgba(255,255,255,0.15)",
                  left: "-5px",
                  top: "4px",
                }}
              />
              <span
                className="font-serif font-light shrink-0 w-14"
                style={{ fontSize: "18px", color: "var(--oxblood-muted)" }}
              >
                {year}
              </span>
              <p className="font-light text-sm leading-[1.8]" style={{ color: "rgba(255,255,255,0.55)" }}>
                {event}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── TEAM / STUDIO CTA ── */}
      <div
        className="py-28 text-center"
        style={{ background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-[700px] mx-auto px-16">
          <p className="font-light text-[10px] tracking-[0.35em] uppercase mb-6" style={{ color: "var(--oxblood-muted)" }}>
            Visit Us
          </p>
          <h2 className="font-serif font-light text-white leading-tight mb-6" style={{ fontSize: "clamp(36px, 4vw, 52px)" }}>
            Our studio is in<br />
            <em className="italic" style={{ color: "var(--oxblood-muted)" }}>Victoria Island, Lagos</em>
          </h2>
          <p className="font-light text-sm leading-[2] mb-10" style={{ color: "rgba(255,255,255,0.4)" }}>
            Open Monday to Friday, 10am – 6pm WAT. Appointments preferred for bespoke consultations.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-[18px] border border-white/50 font-light text-[11px] tracking-[0.3em] uppercase text-white hover:bg-white/10 transition-all duration-300"
            style={{ cursor: "none" }}
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
