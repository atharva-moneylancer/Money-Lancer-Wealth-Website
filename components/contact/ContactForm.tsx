"use client";
import { useState, useRef } from "react";

const SERVICES = [
  "PMS Advisory",
  "AIF Investment",
  "NRI Services",
  "GIFT City",
  "Estate Structuring",
  "General Advisory",
];

const WHATSAPP_NUMBER = "917447414307";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name") as string;
    const phone = fd.get("phone") as string;
    const email = fd.get("email") as string;
    const amount = fd.get("amount") as string;
    const message = fd.get("message") as string;
    const services = fd.getAll("services") as string[];

    const lines = [
      `Hi, I'd like to schedule a consultation.`,
      ``,
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Email:* ${email}`,
    ];
    if (services.length > 0) lines.push(`*Interested in:* ${services.join(", ")}`);
    if (amount) lines.push(`*Investable amount:* ${amount}`);
    if (message.trim()) lines.push(``, `*Message:*`, message.trim());

    const text = encodeURIComponent(lines.join("\n"));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

    // Open WhatsApp in new tab
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-viridian/30 bg-viridian/5 p-10 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gamboge text-ink text-xl font-bold shadow-gold">
          ✓
        </div>
        <h3 className="text-title-s font-bold text-ink">
          WhatsApp message ready
        </h3>
        <p className="mt-2 text-body-m text-slate1">
          Complete the message in WhatsApp to reach our advisory team. For
          urgent matters, call us directly.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-medium text-gamboge hover:text-viridian transition-colors"
        >
          ← Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="block text-xs font-semibold text-slate1 mb-2 uppercase tracking-wider"
          >
            Full name *
          </label>
          <input
            required
            id="cf-name"
            name="name"
            type="text"
            placeholder="Arjun Sharma"
            className="w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate2 focus:border-gamboge focus:outline-none focus:ring-1 focus:ring-gamboge/30 transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="cf-phone"
            className="block text-xs font-semibold text-slate1 mb-2 uppercase tracking-wider"
          >
            Phone *
          </label>
          <input
            required
            id="cf-phone"
            name="phone"
            type="tel"
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate2 focus:border-gamboge focus:outline-none focus:ring-1 focus:ring-gamboge/30 transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="cf-email"
          className="block text-xs font-semibold text-slate1 mb-2 uppercase tracking-wider"
        >
          Email *
        </label>
        <input
          required
          id="cf-email"
          name="email"
          type="email"
          placeholder="arjun@company.com"
          className="w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate2 focus:border-gamboge focus:outline-none focus:ring-1 focus:ring-gamboge/30 transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate1 mb-2 uppercase tracking-wider">
          I&apos;m interested in
        </label>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <label key={s} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="services"
                value={s}
                className="hidden peer"
              />
              <span className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-medium text-slate1 peer-checked:border-gamboge peer-checked:bg-gamboge/10 peer-checked:text-gamboge transition-all hover:border-ink/20 select-none">
                {s}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="cf-amount"
          className="block text-xs font-semibold text-slate1 mb-2 uppercase tracking-wider"
        >
          Investable amount (approx.)
        </label>
        <select
          id="cf-amount"
          name="amount"
          className="w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-slate1 focus:border-gamboge focus:outline-none focus:ring-1 focus:ring-gamboge/30 transition-colors"
        >
          <option value="">Prefer not to say</option>
          <option>₹50L – ₹1 Cr</option>
          <option>₹1 Cr – ₹5 Cr</option>
          <option>₹5 Cr – ₹25 Cr</option>
          <option>₹25 Cr+</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="cf-message"
          className="block text-xs font-semibold text-slate1 mb-2 uppercase tracking-wider"
        >
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder="Tell us about your current situation, goals, or any specific questions…"
          className="w-full resize-none rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate2 focus:border-gamboge focus:outline-none focus:ring-1 focus:ring-gamboge/30 transition-colors"
        />
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gamboge py-3.5 text-sm font-bold text-ink shadow-gold hover:bg-flavescent transition-all duration-200"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Send via WhatsApp →
      </button>

      <p className="text-center text-xs text-slate2">
        Opens WhatsApp with your details pre-filled. We never share your
        information.
      </p>
    </form>
  );
}
