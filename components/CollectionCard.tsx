import Link from "next/link";

interface CollectionCardProps {
  season: string;
  title: string;
  titleItalic?: string;
  italicFirst?: boolean;
  desc: string;
  bgClass: string;
  href?: string;
  aspectClass?: string;
}

export default function CollectionCard({
  season,
  title,
  titleItalic,
  italicFirst = false,
  desc,
  bgClass,
  href = "/collections",
  aspectClass = "aspect-[3/4]",
}: CollectionCardProps) {
  return (
    <Link
      href={href}
      className={`collection-card relative overflow-hidden block ${aspectClass}`}
      style={{ cursor: "none" }}
    >
      {/* Background */}
      <div className={`collection-img-wrap absolute inset-0 ${bgClass}`} />

      {/* Overlay */}
      <div className="collection-overlay absolute inset-0 flex flex-col justify-end p-10">
        <p className="font-light text-[10px] tracking-[0.3em] uppercase text-white/50 mb-2.5">
          {season}
        </p>
        <h3 className="font-serif text-3xl font-light text-white leading-tight mb-1.5">
          {italicFirst ? (
            <>
              <em className="italic">{titleItalic}</em> {title}
            </>
          ) : (
            <>
              {title} <em className="italic">{titleItalic}</em>
            </>
          )}
        </h3>
        <p className="font-light text-[11px] tracking-[0.1em] text-white/50">{desc}</p>
      </div>

      {/* Arrow */}
      <div className="collection-arrow absolute top-10 right-10 w-10 h-10 border border-white/20 rounded-full flex items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          className="w-3.5 h-3.5 stroke-white"
          fill="none"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>
    </Link>
  );
}
