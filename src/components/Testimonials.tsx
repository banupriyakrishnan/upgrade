const reviews = [
  {
    name: "Priya Krishnamurthy",
    location: "Adyar, Chennai",
    rating: 5,
    text: "Raise Eagle transformed our 10-year-old kitchen into something from a magazine. The 3D design was exactly what we got — no surprises. Delivered in 42 days!",
    project: "L-Shape Modular Kitchen",
  },
  {
    name: "Rahul & Deepa Nair",
    location: "Anna Nagar, Chennai",
    rating: 5,
    text: "We were skeptical about the 45-day promise, but they actually came in at 40. The walk-in wardrobe quality is exceptional. Hettich fittings feel premium.",
    project: "Walk-In Wardrobe",
  },
  {
    name: "Suresh Venkataraman",
    location: "OMR, Chennai",
    rating: 5,
    text: "Full home interiors for our 2BHK at a price that fit our budget. The team was professional, clean, and the finish is outstanding. Highly recommend.",
    project: "Full Home Interiors",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-amber-400 font-semibold text-sm uppercase tracking-widest mb-2">What Clients Say</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Loved by 500+ Chennai Families
          </h2>
          <p className="mt-3 text-stone-400 max-w-xl mx-auto">
            All reviews are from real homeowners verified through Google.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <Stars count={r.rating} />
              <p className="mt-4 text-stone-300 text-sm leading-relaxed">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-600/20 flex items-center justify-center text-amber-400 font-bold text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{r.name}</div>
                  <div className="text-stone-500 text-xs">{r.location} · {r.project}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-10">
          {[
            { val: "500+", label: "Homes Done" },
            { val: "4.9★", label: "Google Rating" },
            { val: "45", label: "Day Delivery" },
            { val: "10yr", label: "Warranty" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-amber-400">{s.val}</div>
              <div className="text-stone-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
