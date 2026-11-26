"use client";
import { useState } from "react";

const faqs = [
  {
    q: "How much does a modular kitchen cost in Chennai?",
    a: "A modular kitchen with Raise Eagle starts from ₹1.8 lakh for a basic configuration and goes up based on size, material, and hardware. We provide a detailed itemized quote after a free site visit.",
  },
  {
    q: "Do you really deliver in 45 days?",
    a: "Yes — we put this in writing in every contract. The 45-day clock starts from design sign-off. Our in-house factory ensures we don't depend on third-party vendors for timelines.",
  },
  {
    q: "What materials and hardware brands do you use?",
    a: "We use 18mm BWR-grade plywood or HDHMR boards for carcasses, with Hettich or Hafele hardware as standard. Finish options include PU lacquer, acrylic, membrane, and matte laminates.",
  },
  {
    q: "Is the 3D design truly free?",
    a: "Yes, completely free and with no obligation. If you don't proceed with us, the design is yours to keep. Most clients find they want to proceed after seeing the 3D walkthrough!",
  },
  {
    q: "Do you service all areas of Chennai?",
    a: "We cover all major Chennai areas including Adyar, Anna Nagar, OMR, Velachery, T. Nagar, Nungambakkam, Porur, Sholinganallur, Perambur, and surrounding suburbs.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">
            Common Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="border border-stone-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left px-6 py-4 font-semibold text-stone-900 hover:bg-stone-50 transition-colors"
              >
                <span className="pr-4 text-sm sm:text-base">{f.q}</span>
                <span className={`flex-shrink-0 w-5 h-5 text-amber-600 transition-transform ${open === i ? "rotate-45" : ""}`}>
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-stone-600 text-sm leading-relaxed border-t border-stone-100 pt-3">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
