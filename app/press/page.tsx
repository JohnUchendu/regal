import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Press",
  description:
    "REGAL in the press — features, editorials, and media coverage from Vogue Africa, Thisday Style, ARISE, Guardian Life, and more.",
  alternates: { canonical: "/press" },
  openGraph: {
    title: "Press & Features | REGAL",
    description:
      "REGAL press coverage — Vogue Africa, Thisday Style, ARISE, Guardian Life, and more. For media enquiries contact press@regalofficial.com",
    url: "/press",
  },
};

const features = [
  {
    pub: "Vogue Africa",
    headline: "A Lagos brand with global ambitions — and the craft to match",
    excerpt:
      "Regal's debut in Vogue Africa's annual fashion power list cements the brand's ascension from local darling to international contender. Creative director and founder speaks on identity, craft, and what it means to dress a new generation of African power women.",
    date: "March 2025",
    type: "Cover Feature",
  },
  {
    pub: "Thisday Style",
    headline: "Rewriting what power dressing means for the African woman",
    excerpt:
      "In a cover feature on Nigeria's most exciting emerging designers, Regal stands apart for its uncompromising vision and flawless execution. The brand's Scarlet Reign collection has sparked a national conversation about luxury, identity, and craft.",
    date: "January 2025",
    type: "Editorial",
  },
  {
    pub: "Guardian Life",
    headline: "Impeccable construction. Unapologetic silhouette.",
    excerpt:
      "Our fashion critic attends the Scarlet Reign presentation and finds a designer fully in command of her aesthetic. 'Every seam has a reason. Every silhouette makes a statement,' she writes in a five-star review.",
    date: "October 2024",
    type: "Review",
  },
  {
    pub: "ARISE Fashion",
    headline: "The brand every Lagos woman is watching",
    excerpt:
      "From a whisper on social media to a roar on the runway — the story of Regal's rapid rise in Nigeria's competitive fashion landscape, and why its founder refuses to rush a single stitch.",
    date: "July 2024",
    type: "Profile",
  },
  {
    pub: "Business Day Weekend",
    headline: "The economics of homegrown luxury fashion",
    excerpt:
      "Regal is cited as a leading example of the new wave of Nigerian brands building prestige without compromising on accessibility — and the business model making it work.",
    date: "April 2024",
    type: "Feature",
  },
  {
    pub: "Bella Naija Style",
    headline: "10 Nigerian designers you need to know in 2024",
    excerpt:
      "Regal makes the definitive list of this year's most exciting Nigerian fashion talent, praised for its consistency, craftsmanship, and ability to make every woman wearing it feel like royalty.",
    date: "January 2024",
    type: "Roundup",
  },
];

const logos = [
  "Vogue Africa",
  "Thisday Style",
  "ARISE",
  "Guardian Life",
  "Business Day",
  "Bella Naija",
];

export default function PressPage() {
  return (
    <div className="pt-[var(--nav-h)]" style={{ background: "var(--off-white)", minHeight: "100vh" }}>
      <div className="max-w-[1400px] mx-auto px-16 py-20">

        {/* Header */}
        <SectionLabel text="Media" />
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6 gap-6">
          <h1
            className="font-serif font-light leading-none"
            style={{ fontSize: "clamp(52px, 6vw, 80px)" }}
          >
            Press &amp;<br />
            <em className="italic" style={{ color: "var(--oxblood)" }}>Features</em>
          </h1>
          <div className="md:text-right">
            <p className="font-light text-sm leading-[2] max-w-sm" style={{ color: "var(--text-gray)" }}>
              For press enquiries, interview bookings, or to request a media kit, contact{" "}
              <a
                href="mailto:press@regalofficial.com"
                className="transition-colors duration-300 hover:opacity-70"
                style={{ color: "var(--oxblood)", cursor: "none" }}
              >
                press@regalofficial.com
              </a>
            </p>
          </div>
        </div>

        {/* As-seen-in logos row */}
        <div
          className="flex flex-wrap gap-0 border mb-20 mt-12"
          style={{ borderColor: "var(--warm-gray)" }}
        >
          {logos.map((name) => (
            <div
              key={name}
              className="flex-1 min-w-[140px] flex items-center justify-center py-8 px-6 border-r last:border-r-0 text-center"
              style={{ borderColor: "var(--warm-gray)" }}
            >
              <span className="font-serif text-lg font-light italic" style={{ color: "var(--mid-gray)" }}>
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Feature list */}
        <div>
          {features.map(({ pub, headline, excerpt, date, type }) => (
            <article
              key={pub + date}
              className="press-feature grid md:grid-cols-[200px_1fr_auto] gap-y-4 md:gap-16 items-start py-12 border-b transition-colors duration-300 hover:bg-oxblood-pale"
              style={{ borderColor: "var(--warm-gray)", margin: "0 -64px", padding: "48px 64px" }}
            >
              {/* Publication */}
              <div>
                <p
                  className="font-serif text-2xl font-light italic mb-2"
                  style={{ color: "var(--oxblood)" }}
                >
                  {pub}
                </p>
                <span
                  className="inline-block px-3 py-1 font-light text-[9px] tracking-[0.25em] uppercase"
                  style={{
                    background: "var(--oxblood-pale)",
                    color: "var(--oxblood)",
                  }}
                >
                  {type}
                </span>
              </div>

              {/* Content */}
              <div>
                <h2 className="font-serif text-xl font-light leading-snug mb-3">{headline}</h2>
                <p className="font-light text-[13px] leading-[1.8]" style={{ color: "var(--text-gray)" }}>
                  {excerpt}
                </p>
              </div>

              {/* Date */}
              <p
                className="font-light text-[11px] tracking-[0.15em] whitespace-nowrap"
                style={{ color: "var(--mid-gray)" }}
              >
                {date}
              </p>
            </article>
          ))}
        </div>

        {/* Media Kit CTA */}
        <div
          className="mt-24 py-20 text-center border"
          style={{ borderColor: "var(--warm-gray)", background: "white" }}
        >
          <p
            className="font-light text-[10px] tracking-[0.35em] uppercase mb-5"
            style={{ color: "var(--oxblood)" }}
          >
            Media Resources
          </p>
          <h2
            className="font-serif font-light leading-tight mb-5"
            style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
          >
            Need assets or a{" "}
            <em className="italic" style={{ color: "var(--oxblood)" }}>media kit?</em>
          </h2>
          <p
            className="font-light text-sm leading-[2] max-w-md mx-auto mb-10"
            style={{ color: "var(--text-gray)" }}
          >
            High-resolution imagery, brand guidelines, collection notes, and founder bios are
            available on request for verified media.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-[18px] font-light text-[11px] tracking-[0.3em] uppercase text-white transition-all duration-300"
            style={{ background: "var(--oxblood)", cursor: "none" }}
          >
            Request Media Kit
          </Link>
        </div>
      </div>
    </div>
  );
}
