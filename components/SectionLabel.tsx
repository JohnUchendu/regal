interface SectionLabelProps {
  text: string;
  light?: boolean;
}

export default function SectionLabel({ text, light = false }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-5 mb-16">
      <div
        className="w-8 h-px"
        style={{ background: light ? "rgba(255,255,255,0.2)" : "var(--oxblood)" }}
      />
      <span
        className="font-light text-[10px] tracking-[0.35em] uppercase"
        style={{ color: light ? "rgba(255,255,255,0.4)" : "var(--oxblood)" }}
      >
        {text}
      </span>
    </div>
  );
}
