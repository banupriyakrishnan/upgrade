import Image from "next/image";
import QuoteForm from "./QuoteForm";

const badges = [
  { icon: "🏠", label: "500+ Chennai Homes" },
  { icon: "🛡️", label: "10-Year Warranty" },
  { icon: "⚡", label: "45-Day Delivery" },
  { icon: "🎨", label: "Free 3D Design" },
];

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-stone-900 overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80"
        alt="Beautiful modular kitchen interior"
        fill
        priority
        className="object-cover opacity-40"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-900/70 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-amber-600/20 border border-amber-500/40 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-300 text-xs font-semibold tracking-wider uppercase">
                Chennai&apos;s Most Trusted Modular Studio
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold leading-tight text-white mb-5">
              Modular Kitchens &{" "}
              <span className="text-amber-400">Wardrobes</span>{" "}
              That Transform Your Home
            </h1>

            <p className="text-lg text-stone-300 mb-8 leading-relaxed max-w-lg">
              Custom-designed, factory-finished modular interiors with a{" "}
              <strong className="text-white">10-year warranty</strong> and{" "}
              <strong className="text-white">45-day delivery</strong> — no delays,
              no surprises.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2"
                >
                  <span>{b.icon}</span>
                  <span className="text-sm font-medium text-stone-200">{b.label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#quote"
                className="inline-flex justify-center items-center px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-base shadow-lg transition-all hover:shadow-amber-500/30 hover:-translate-y-0.5"
              >
                Book Free Consultation →
              </a>
              <a
                href="#portfolio"
                className="inline-flex justify-center items-center px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base transition-all"
              >
                View Our Work
              </a>
            </div>
          </div>

          {/* Right: quote form */}
          <div className="lg:flex justify-end hidden">
            <QuoteForm compact />
          </div>
        </div>

        {/* Mobile quote form below copy */}
        <div className="mt-10 lg:hidden">
          <QuoteForm compact />
        </div>
      </div>
    </section>
  );
}
