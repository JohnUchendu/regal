import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with REGAL — book a bespoke consultation, enquire about ready-to-wear, or reach our press team. Studio in Victoria Island, Lagos.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | REGAL",
    description:
      "Book a bespoke consultation or reach the REGAL team. Studio in Victoria Island, Lagos. hello@regalofficial.com",
    url: "/contact",
  },
};

const details = [
  { label: "Studio", value: "Victoria Island, Lagos, Nigeria" },
  { label: "Email", value: "hello@regalofficial.com", href: "mailto:hello@regalofficial.com" },
  { label: "Press", value: "press@regalofficial.com", href: "mailto:press@regalofficial.com" },
  { label: "Instagram", value: "@regal.official_", href: "https://www.instagram.com/regal.official_" },
  { label: "Studio Hours", value: "Mon – Fri, 10am – 6pm WAT" },
];

export default function ContactPage() {
  return (
    <div className="pt-[var(--nav-h)]" style={{ background: "var(--cream)", minHeight: "100vh" }}>
      <div className="max-w-[1400px] mx-auto px-16 py-20">
        <div className="grid md:grid-cols-2 gap-24 items-start">

          {/* LEFT */}
          <div>
            <SectionLabel text="Get in Touch" />
            <h1
              className="font-serif font-light leading-[1.05] mb-8"
              style={{ fontSize: "clamp(40px, 4.5vw, 60px)" }}
            >
              Let&apos;s create<br />
              something<br />
              <em className="italic" style={{ color: "var(--oxblood)" }}>remarkable.</em>
            </h1>
            <p className="font-light text-sm leading-[2] mb-12" style={{ color: "var(--text-gray)" }}>
              Whether you&apos;re enquiring about a bespoke commission, a press feature, a
              collaboration, or simply want to know more about our collections — we&apos;d
              love to hear from you.
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-0">
              {details.map(({ label, value, href }) => (
                <div
                  key={label}
                  className="flex flex-col gap-1.5 py-6 border-b"
                  style={{ borderColor: "var(--warm-gray)" }}
                >
                  <span
                    className="font-light text-[10px] tracking-[0.3em] uppercase"
                    style={{ color: "var(--mid-gray)" }}
                  >
                    {label}
                  </span>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-sans text-sm transition-colors duration-300 hover:opacity-70"
                      style={{ color: "var(--oxblood)", cursor: "none" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-sans text-sm" style={{ color: "var(--dark)" }}>
                      {value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="pt-4">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
