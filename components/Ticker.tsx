const items = [
  "Ready-to-Wear",
  "Bespoke Tailoring",
  "Accessories",
  "Lagos · Port Harcourt · London",
  "New Season Now",
  "REGAL SS 2025",
];

export default function Ticker() {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden whitespace-nowrap py-3.5" style={{ background: "var(--oxblood)" }}>
      <div className="ticker-track inline-flex">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="font-light text-[10px] tracking-[0.3em] uppercase text-white/80 px-10">
              {item}
            </span>
            <span className="text-white/30 text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
