import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-8"
      style={{ background: "var(--dark)", color: "white", paddingTop: "var(--nav-h)" }}
    >
      <p
        className="font-serif font-light leading-none mb-6 select-none"
        style={{ fontSize: "200px", color: "rgba(255,255,255,0.04)" }}
      >
        404
      </p>
      <p
        className="font-light text-[10px] tracking-[0.35em] uppercase mb-5"
        style={{ color: "var(--oxblood-muted)" }}
      >
        Page not found
      </p>
      <h1 className="font-serif text-4xl font-light mb-6">
        This page doesn&apos;t exist — yet.
      </h1>
      <p className="font-light text-sm leading-[2] max-w-xs mb-12" style={{ color: "rgba(255,255,255,0.4)" }}>
        The page you&apos;re looking for may have moved or been removed. Let us take you somewhere worthy of your time.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-4 px-12 py-[18px] border border-white/50 font-light text-[11px] tracking-[0.3em] uppercase text-white hover:bg-white/10 transition-all duration-300"
        style={{ cursor: "none" }}
      >
        Return Home
      </Link>
    </div>
  );
}
