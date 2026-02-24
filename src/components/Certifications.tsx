"use client";

const certifications = [
  {
    name: "ISO 9001",
    description: "Système de management de la qualité",
    icon: "Q",
  },
  {
    name: "ISO 14001",
    description: "Système de management environnemental",
    icon: "E",
  },
  {
    name: "VCA**",
    description: "Liste de contrôle Sécurité, Santé et Environnement",
    icon: "V",
  },
  {
    name: "ACQPA",
    description: "Qualification pour peinture anticorrosion",
    icon: "A",
  },
  {
    name: "OHGPI",
    description: "Homologation des garanties de peintures industrielles",
    icon: "O",
  },
];

const sectors = [
  "Chimie & Pétrochimie",
  "Sidérurgie",
  "Cimenteries",
  "Sucreries",
  "Carrières",
  "Agroalimentaire",
  "Textile",
  "Construction métallique",
  "Énergie & Nucléaire",
  "Transport ferroviaire",
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-surface industrial-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">
            Qualité & Conformité
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
            Certifications & Secteurs
          </h2>
          <p className="mt-4 text-steel-light max-w-2xl mx-auto text-lg">
            Nos certifications témoignent de notre engagement envers la qualité,
            la sécurité et l&apos;environnement.
          </p>
        </div>

        {/* Certifications */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:border-accent/30 hover:-translate-y-1"
            >
              <div className="w-16 h-16 mx-auto bg-primary rounded-2xl flex items-center justify-center text-accent font-bold text-2xl group-hover:bg-accent group-hover:text-white transition-all">
                {cert.icon}
              </div>
              <h3 className="mt-4 font-bold text-primary text-lg">
                {cert.name}
              </h3>
              <p className="mt-2 text-steel-light text-sm leading-relaxed">
                {cert.description}
              </p>
            </div>
          ))}
        </div>

        {/* Sectors */}
        <div className="bg-white rounded-3xl p-10 lg:p-12 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">
            Secteurs d&apos;Intervention
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {sectors.map((sector) => (
              <span
                key={sector}
                className="inline-flex items-center gap-2 bg-surface hover:bg-accent/10 text-steel hover:text-primary px-5 py-2.5 rounded-full text-sm font-medium transition-all border border-gray-100 hover:border-accent/20 cursor-default"
              >
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                {sector}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
