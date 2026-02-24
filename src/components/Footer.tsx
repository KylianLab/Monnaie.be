"use client";

const footerLinks = {
  services: [
    { label: "Peinture Industrielle", href: "#services" },
    { label: "Grandes Hauteurs", href: "#services" },
    { label: "Peinture Bâtiment", href: "#services" },
    { label: "Monnaie France", href: "#services" },
    { label: "Traitement Anticorrosion", href: "#services" },
  ],
  entreprise: [
    { label: "À Propos", href: "#apropos" },
    { label: "Réalisations", href: "#realisations" },
    { label: "Certifications", href: "#certifications" },
    { label: "Emplois", href: "#contact" },
    { label: "Groupe DECUBE", href: "#apropos" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div>
                <span className="font-bold text-xl tracking-tight">
                  MONNAIE
                </span>
                <span className="text-accent font-semibold text-sm ml-1">
                  S.A.
                </span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Depuis 1884, spécialistes en peintures industrielles, traitements
              anticorrosion et revêtements spéciaux en Belgique et en France.
            </p>
            <p className="text-white/30 text-xs mt-4">
              Groupe DECUBE S.A.
              <br />
              BE 0437.908.181
            </p>
          </div>

          {/* Services links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Entreprise</h4>
            <ul className="space-y-2.5">
              {footerLinks.entreprise.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3 text-white/50 text-sm">
              <p>
                Quai du Pont Canal 3 B
                <br />
                7110 Strépy-Bracquegnies
                <br />
                Belgique
              </p>
              <div className="pt-2">
                <p className="text-white/30 text-xs">
                  Monnaie France S.A.S.
                  <br />
                  Région de Bordeaux, France
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Monnaie S.A. Tous droits
            réservés.
          </p>
          <div className="flex items-center gap-6 text-white/30 text-sm">
            <a href="#" className="hover:text-accent transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Mentions légales
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
