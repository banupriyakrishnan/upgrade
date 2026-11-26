export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="text-xl font-bold text-white mb-3">
              Raise<span className="text-amber-500">Eagle</span>
              <span className="text-sm text-stone-500 font-normal ml-1">Interiors</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Chennai&apos;s most trusted modular kitchen and wardrobe studio. Factory-precision, delivered in 45 days.
            </p>
            <div className="flex gap-3">
              {["fb", "ig", "yt"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-amber-600 flex items-center justify-center text-xs font-bold text-stone-400 hover:text-white transition-all uppercase"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {["Modular Kitchen", "Wardrobes & Walk-ins", "Full Home Interiors", "Pooja Units", "TV & Entertainment Units"].map((item) => (
                <li key={item}>
                  <a href="#services" className="hover:text-amber-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {["About Us", "Portfolio", "Process", "Testimonials", "Blog", "Careers"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-amber-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>No. 12, 3rd Floor, Anna Nagar West<br />Chennai – 600 040, Tamil Nadu</span>
              </li>
              <li>
                <a href="tel:+919876543210" className="hover:text-amber-400 transition-colors">
                  📞 +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:hello@raiseeagleinteriors.com" className="hover:text-amber-400 transition-colors">
                  ✉️ hello@raiseeagleinteriors.com
                </a>
              </li>
              <li className="text-xs text-stone-600">Mon–Sat · 9 AM to 7 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-stone-600">
          <p>© 2026 Raise Eagle Interiors. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-stone-400">Privacy Policy</a>
            <a href="#" className="hover:text-stone-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
