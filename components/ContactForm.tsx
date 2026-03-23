"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const enquiryTypes = [
  "Bespoke Commission",
  "Ready-to-Wear Styling",
  "Press / Media",
  "Collaboration / Brand Partnership",
  "General Enquiry",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Simulate sending — wire up to your API route or Resend/Formspree here
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center justify-center text-center py-24 border"
        style={{ borderColor: "var(--warm-gray)", background: "white" }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mb-8"
          style={{ background: "var(--oxblood-pale)" }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="var(--oxblood)" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <p className="font-serif text-2xl font-light mb-3">Enquiry received</p>
        <p className="font-light text-sm leading-[2] max-w-xs" style={{ color: "var(--text-gray)" }}>
          Thank you for reaching out. The Regal team will be in touch within 2 business days.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-10 font-light text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 hover:opacity-60"
          style={{ color: "var(--oxblood)", cursor: "none" }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Name row */}
      <div className="grid grid-cols-2 gap-8">
        {[
          { label: "First Name", placeholder: "Amara", name: "firstName" },
          { label: "Last Name", placeholder: "Osei", name: "lastName" },
        ].map(({ label, placeholder, name }) => (
          <div key={name} className="flex flex-col gap-2.5">
            <label
              htmlFor={name}
              className="font-light text-[10px] tracking-[0.25em] uppercase"
              style={{ color: "var(--text-gray)" }}
            >
              {label}
            </label>
            <input
              id={name}
              name={name}
              type="text"
              placeholder={placeholder}
              required
              style={{ cursor: "none" }}
              className="bg-transparent border-0 border-b pb-3 font-sans text-sm outline-none transition-colors duration-300 placeholder:text-mid-gray focus:border-b-oxblood"
              css-border-bottom="1px solid var(--warm-gray)"
              onFocus={(e) => (e.target.style.borderBottomColor = "var(--oxblood)")}
              onBlur={(e) => (e.target.style.borderBottomColor = "var(--warm-gray)")}
              onMouseEnter={(e) => (e.currentTarget.style.cursor = "none")}
            />
          </div>
        ))}
      </div>

      {/* Email */}
      <FieldInput label="Email Address" name="email" type="email" placeholder="you@email.com" required />

      {/* Enquiry type */}
      <div className="flex flex-col gap-2.5">
        <label
          htmlFor="enquiryType"
          className="font-light text-[10px] tracking-[0.25em] uppercase"
          style={{ color: "var(--text-gray)" }}
        >
          Enquiry Type
        </label>
        <select
          id="enquiryType"
          name="enquiryType"
          style={{
            cursor: "none",
            background: "transparent",
            borderBottom: "1px solid var(--warm-gray)",
            appearance: "none",
          }}
          className="pb-3 font-sans text-sm outline-none transition-colors duration-300"
          onFocus={(e) => (e.target.style.borderBottomColor = "var(--oxblood)")}
          onBlur={(e) => (e.target.style.borderBottomColor = "var(--warm-gray)")}
        >
          <option value="">Select</option>
          {enquiryTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2.5">
        <label
          htmlFor="message"
          className="font-light text-[10px] tracking-[0.25em] uppercase"
          style={{ color: "var(--text-gray)" }}
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your vision..."
          style={{
            cursor: "none",
            background: "transparent",
            resize: "none",
            borderBottom: "1px solid var(--warm-gray)",
          }}
          className="pb-3 font-sans text-sm outline-none transition-colors duration-300 placeholder:text-mid-gray"
          onFocus={(e) => (e.target.style.borderBottomColor = "var(--oxblood)")}
          onBlur={(e) => (e.target.style.borderBottomColor = "var(--warm-gray)")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        style={{ cursor: "none", background: status === "sending" ? "var(--oxblood-muted)" : "var(--dark)" }}
        className="self-start px-12 py-[18px] font-light text-[11px] tracking-[0.3em] uppercase text-white transition-colors duration-300 hover:bg-oxblood disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}

/* Small reusable inline field */
function FieldInput({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <label
        htmlFor={name}
        className="font-light text-[10px] tracking-[0.25em] uppercase"
        style={{ color: "var(--text-gray)" }}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        style={{
          cursor: "none",
          background: "transparent",
          borderBottom: "1px solid var(--warm-gray)",
        }}
        className="pb-3 font-sans text-sm outline-none transition-colors duration-300 placeholder:text-mid-gray"
        onFocus={(e) => (e.target.style.borderBottomColor = "var(--oxblood)")}
        onBlur={(e) => (e.target.style.borderBottomColor = "var(--warm-gray)")}
      />
    </div>
  );
}
