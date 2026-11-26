import Image from "next/image";

const services = [
  {
    title: "Modular Kitchens",
    description:
      "German hardware, soft-close shutters, and custom configurations for Indian cooking styles. Hettich/Hafele fittings as standard.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    tag: "Most Popular",
    features: ["L-shape, U-shape, Island", "Granite / Quartz countertops", "10-yr warranty on carcass"],
  },
  {
    title: "Wardrobes & Walk-ins",
    description:
      "Floor-to-ceiling sliding wardrobes, walk-in closets, and swing-door units customized to every room layout.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    tag: "Top Rated",
    features: ["Sliding & swing doors", "Sensor-lit interiors", "Full interior accessories"],
  },
  {
    title: "Full Home Interiors",
    description:
      "End-to-end design from false ceilings to furniture — single-vendor, single point of contact.",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    tag: "Best Value",
    features: ["Living + bedroom + kitchen", "Turnkey delivery", "3D walkthrough included"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">
            Everything Your Home Needs
          </h2>
          <p className="mt-3 text-stone-500 max-w-xl mx-auto">
            From a single modular kitchen to a complete home transformation — we handle it all in one place.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-xl transition-all overflow-hidden"
            >
              {/* Tag */}
              <div className="absolute top-4 right-4 z-10 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                {s.tag}
              </div>

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-stone-900 mb-2">{s.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">{s.description}</p>
                <ul className="flex flex-col gap-1.5 mb-5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-stone-700">
                      <span className="text-amber-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#quote"
                  className="inline-flex items-center text-amber-600 font-semibold text-sm hover:text-amber-700 group-hover:gap-2 gap-1 transition-all"
                >
                  Get a Quote →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
