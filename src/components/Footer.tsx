const links = [
  { label: "Inventory", href: "#inventory" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <a href="#" className="text-2xl font-extrabold text-white tracking-tight">
              Auto<span className="text-primary">Max</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Premium new and pre-owned vehicles at unbeatable prices. Your trusted dealership for over 15 years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-gray-500 hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>1234 Motor Avenue, Dallas, TX 75201</li>
              <li>(555) 123-4567</li>
              <li>sales@automaxmotors.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} AutoMax Motors. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
