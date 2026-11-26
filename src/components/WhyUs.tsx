const usps = [
  {
    icon: "🏭",
    title: "Factory-Made Precision",
    desc: "Every cabinet is CNC-cut in our own Chennai factory — no site carpentry, no sawdust in your home.",
  },
  {
    icon: "📐",
    title: "Free 3D Design",
    desc: "Our designers create a photorealistic 3D walkthrough before you spend a single rupee.",
  },
  {
    icon: "🛡️",
    title: "10-Year Warranty",
    desc: "Industry-leading warranty on all carcasses. Hettich/Hafele hardware with 5-yr manufacturer coverage.",
  },
  {
    icon: "⚡",
    title: "45-Day Delivery",
    desc: "From sign-off to move-in in 45 days — written commitment in every contract.",
  },
  {
    icon: "💰",
    title: "No Hidden Costs",
    desc: "One detailed quote upfront. No revision charges, no escalation surprises.",
  },
  {
    icon: "🔧",
    title: "Post-Install Support",
    desc: "Dedicated support team for adjustments, touch-ups, and service calls for 1 full year.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2">Why Choose Us</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">
            Built Different. Delivered Better.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((u) => (
            <div
              key={u.title}
              className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="text-3xl mb-4">{u.icon}</div>
              <h3 className="font-bold text-stone-900 text-lg mb-2">{u.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
