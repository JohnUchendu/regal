import Link from "next/link";

const footerLinks = {
  Explore: [
    { href: "/collections", label: "Collections" },
    { href: "/lookbook", label: "Lookbook" },
    { href: "/about", label: "About" },
    { href: "/press", label: "Press" },
  ],
  Services: [
    { href: "/contact", label: "Bespoke Atelier" },
    { href: "/contact", label: "Styling Sessions" },
    { href: "/contact", label: "Brand Collaborations" },
  ],
  Contact: [
    { href: "mailto:hello@regalofficial.com", label: "hello@regalofficial.com" },
    { href: "mailto:press@regalofficial.com", label: "press@regalofficial.com" },
    { href: "/contact", label: "Book a Consultation" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-regal text-white pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14 mb-20">
          {/* Brand */}
          <div>
            <p className="font-serif text-3xl font-light tracking-[0.2em] mb-5">REGAL</p>
            <p className="font-light text-xs font-light text-white/40 leading-relaxed max-w-[260px] mb-8">
              A Lagos-born fashion house dressing extraordinary women for the world.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/regal.official_"
                target="_blank"
                rel="noopener noreferrer"
                className="font-light text-[10px] tracking-[0.2em] uppercase text-white/30 hover:text-oxblood-muted transition-colors duration-300"
                style={{ cursor: "none" }}
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col}>
              <p className="font-light text-[10px] tracking-[0.3em] uppercase text-white/30 mb-6">
                {col}
              </p>
              <ul className="flex flex-col gap-4">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="font-light text-[13px] font-light text-white/60 hover:text-white transition-colors duration-300 tracking-wide"
                      style={{ cursor: "none" }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.08] pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-light text-[11px] text-white/20 tracking-wide">
            © {new Date().getFullYear()} Regal Official. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms"].map((t) => (
              <Link
                key={t}
                href="#"
                className="font-light text-[11px] text-white/20 hover:text-white/50 transition-colors duration-300"
                style={{ cursor: "none" }}
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
