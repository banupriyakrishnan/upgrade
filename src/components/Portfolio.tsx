import Image from "next/image";

const projects = [
  {
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    title: "Adyar L-Shape Kitchen",
    area: "142 sq ft",
    type: "Kitchen",
  },
  {
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    title: "Velachery Walk-In Wardrobe",
    area: "80 sq ft",
    type: "Wardrobe",
  },
  {
    img: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80",
    title: "Anna Nagar U-Shape Kitchen",
    area: "180 sq ft",
    type: "Kitchen",
  },
  {
    img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    title: "OMR Master Bedroom",
    area: "240 sq ft",
    type: "Wardrobe",
  },
  {
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    title: "T. Nagar Full Home",
    area: "1,100 sq ft",
    type: "Full Home",
  },
  {
    img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
    title: "Porur Island Kitchen",
    area: "200 sq ft",
    type: "Kitchen",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2">Our Work</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">
            500+ Chennai Homes, Transformed
          </h2>
          <p className="mt-3 text-stone-500 max-w-xl mx-auto">
            Real projects, real homeowners. Every space below was delivered within 45 days.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.title} className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm hover:shadow-xl transition-shadow">
              <Image
                src={p.img}
                alt={p.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">{p.type}</span>
                <h3 className="text-white font-bold text-base">{p.title}</h3>
                <p className="text-stone-300 text-xs">{p.area}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#quote"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white font-bold transition-all"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
