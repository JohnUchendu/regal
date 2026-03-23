import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";
import CollectionCard from "@/components/CollectionCard";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Browse all REGAL collections — six seasons of statement dressing from Port Harcourt. Ready-to-wear, bespoke tailoring, and accessories for extraordinary women.",
  alternates: { canonical: "/collections" },
  openGraph: {
    title: "Collections | REGAL",
    description:
      "Six seasons of statement dressing. Browse all REGAL collections — ready-to-wear, bespoke, and accessories.",
    url: "/collections",
  },
};

const collections = [
  {
    season: "SS 2025",
    title: "Reign",
    titleItalic: "Scarlet",
    italicFirst: true,
    desc: "Ready-to-Wear · 24 Pieces",
    bgClass: "bg-gradient-to-br from-[#2a1015] to-[#4a1520]",
  },
  {
    season: "AW 2024",
    title: "Dark",
    titleItalic: "Opulence",
    desc: "Bespoke · 12 Pieces",
    bgClass: "bg-gradient-to-br from-[#0f1a10] to-[#15401a]",
  },
  {
    season: "AW 2024",
    title: "Midnight",
    titleItalic: "Lagos",
    italicFirst: true,
    desc: "Accessories · 18 Pieces",
    bgClass: "bg-gradient-to-br from-[#0f0f20] to-[#151540]",
  },
  {
    season: "SS 2024",
    title: "Meridian",
    titleItalic: "Golden",
    italicFirst: true,
    desc: "Ready-to-Wear · 20 Pieces",
    bgClass: "bg-gradient-to-br from-[#201508] to-[#402a10]",
  },
  {
    season: "AW 2023",
    title: "Throne",
    titleItalic: "Crimson",
    italicFirst: true,
    desc: "Bespoke · 8 Pieces",
    bgClass: "bg-gradient-to-br from-[#1a0f10] to-[#3d1520]",
  },
  {
    season: "SS 2023",
    title: "Emerald",
    titleItalic: "Eternal",
    italicFirst: true,
    desc: "Accessories · 14 Pieces",
    bgClass: "bg-gradient-to-br from-[#0a1a15] to-[#10352a]",
  },
  {
    season: "AW 2022",
    title: "Hour",
    titleItalic: "Velvet",
    italicFirst: true,
    desc: "Ready-to-Wear · 22 Pieces",
    bgClass: "bg-gradient-to-br from-[#100a1a] to-[#201035]",
  },
  {
    season: "SS 2022",
    title: "Origin",
    titleItalic: "The",
    italicFirst: true,
    desc: "Debut Collection · 16 Pieces",
    bgClass: "bg-gradient-to-br from-[#1a1005] to-[#352008]",
  },
];

export default function CollectionsPage() {
  return (
    <div className="pt-[var(--nav-h)]" style={{ background: "var(--off-white)", minHeight: "100vh" }}>
      <div className="max-w-[1400px] mx-auto px-16 py-20">
        <SectionLabel text="Archive" />
        <h1
          className="font-serif font-light leading-none mb-5"
          style={{ fontSize: "clamp(52px, 6vw, 80px)" }}
        >
          Collections
        </h1>
        <p className="font-light text-[13px] text-text-gray tracking-wide leading-[2] max-w-[480px] mb-20">
          Six seasons of statement dressing. From ready-to-wear to bespoke — every collection
          a chapter in the Regal story.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-[2px]">
          {collections.map((c, i) => (
            <CollectionCard
              key={i}
              {...c}
              href="/collections"
              aspectClass="aspect-[2/3]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
