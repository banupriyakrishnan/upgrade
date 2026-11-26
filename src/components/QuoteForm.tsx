"use client";
import { useState } from "react";

interface QuoteFormProps {
  compact?: boolean;
}

export default function QuoteForm({ compact = false }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className={`bg-white rounded-2xl shadow-2xl p-8 text-center ${compact ? "w-full max-w-sm" : "max-w-lg mx-auto"}`}
      >
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">We&apos;ll Call You Within 24 Hours!</h3>
        <p className="text-stone-600 text-sm">
          Our design consultant will reach out to understand your space and schedule a free visit.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-2xl shadow-2xl ${compact ? "w-full max-w-sm p-6" : "max-w-lg mx-auto p-8"}`}
    >
      <div className="mb-5">
        <h3 className={`font-bold text-stone-900 ${compact ? "text-lg" : "text-2xl"}`}>
          Get a Free 3D Design + Quote
        </h3>
        <p className="text-stone-500 text-sm mt-1">No obligation · Response within 24 hrs</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          required
          placeholder="Your Name"
          className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder:text-stone-400"
        />
        <input
          type="tel"
          name="phone"
          required
          placeholder="Phone Number"
          className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder:text-stone-400"
        />
        <select
          name="service"
          required
          className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 text-stone-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="">I need help with…</option>
          <option value="kitchen">Modular Kitchen</option>
          <option value="wardrobe">Wardrobe / Walk-In Closet</option>
          <option value="both">Kitchen + Wardrobe</option>
          <option value="full">Full Home Interiors</option>
        </select>

        {!compact && (
          <input
            type="text"
            name="area"
            placeholder="Area / Locality in Chennai (optional)"
            className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder:text-stone-400"
          />
        )}

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-base shadow-md transition-all hover:-translate-y-0.5"
        >
          Get My Free Quote →
        </button>
      </form>

      <p className="text-xs text-stone-400 text-center mt-3">
        🔒 Your details are safe with us. No spam, ever.
      </p>
    </div>
  );
}
