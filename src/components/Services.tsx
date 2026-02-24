"use client";

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Peinture Industrielle",
    subtitle: "En atelier & sur site",
    description:
      "Grenaillage, sablage, microbillage, métallisation et application de revêtements époxy, polyuréthane et intumescents. Traitement anticorrosion pour la chimie, pétrochimie, sidérurgie et agroalimentaire.",
    features: ["Anticorrosion", "Époxy & Polyuréthane", "Métallisation", "Sols industriels"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
    title: "Grandes Hauteurs",
    subtitle: "Structures & environnement électrique",
    description:
      "Peinture anticorrosion sur lignes aériennes, stations haute tension (6kV à 400kV), pylônes et caténaires. Montage de pylônes et tirage de câbles sur pylônes haute tension.",
    features: ["Lignes haute tension", "Pylônes & caténaires", "Ouvrages d'art", "Montage pylônes"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
    title: "Peinture Bâtiment",
    subtitle: "Revêtements de sols & décoration",
    description:
      "Mise en peinture de locaux, tuyauteries et charpentes métalliques. Personnel formé pour zones contrôlées, incluant les centrales nucléaires. Patines, décorations de façades et peinture anti-feu.",
    features: ["Zones contrôlées", "Décoration façades", "Anti-feu", "Sols souples"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Monnaie France",
    subtitle: "Filiale Bordeaux depuis 2014",
    description:
      "Notre filiale française basée dans la région de Bordeaux, qualifiée ACQPA et agréée OHGPI pour les applications de peinture anticorrosion en environnement électrique et industriel.",
    features: ["ACQPA qualifié", "OHGPI agréé", "Environnement électrique", "Région Bordeaux"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-surface industrial-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">
            Nos Expertises
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
            Services & Domaines d&apos;Activité
          </h2>
          <p className="mt-4 text-steel-light max-w-2xl mx-auto text-lg">
            Six domaines d&apos;expertise couvrant l&apos;ensemble des besoins en peinture
            industrielle, revêtements spéciaux et travaux en hauteur.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-accent/20 hover:-translate-y-1"
            >
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-accent/10 text-accent rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary">
                    {service.title}
                  </h3>
                  <p className="text-accent text-sm font-medium mt-0.5">
                    {service.subtitle}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-steel-light leading-relaxed">
                {service.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-block bg-surface text-steel text-xs font-medium px-3 py-1.5 rounded-full border border-gray-100"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
