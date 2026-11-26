const steps = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "Book a call or site visit. Our designer understands your space, style, and budget — zero pressure.",
    time: "Day 1",
  },
  {
    num: "02",
    title: "3D Design & Quote",
    desc: "Receive a photorealistic 3D walkthrough and detailed itemized quote within 72 hours.",
    time: "Day 2–4",
  },
  {
    num: "03",
    title: "Factory Production",
    desc: "CNC-precision manufacturing in our Chennai facility. Quality-checked before dispatch.",
    time: "Day 5–35",
  },
  {
    num: "04",
    title: "Installation & Handover",
    desc: "Professional installation by our trained crew. Site cleanup included. Keys handed over on Day 45.",
    time: "Day 36–45",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2">How It Works</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">
            From Idea to Move-In in 45 Days
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-amber-200" />

          {steps.map((s, i) => (
            <div key={s.num} className="relative bg-white rounded-2xl p-6 shadow-sm border border-stone-100 text-center">
              {/* Step bubble */}
              <div className={`mx-auto mb-4 w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-md ${i === 3 ? "bg-amber-600 text-white" : "bg-amber-100 text-amber-700"}`}>
                {s.num}
              </div>
              <div className="text-xs text-amber-600 font-semibold uppercase tracking-wider mb-1">{s.time}</div>
              <h3 className="font-bold text-stone-900 text-base mb-2">{s.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
