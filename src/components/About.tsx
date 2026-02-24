"use client";

const milestones = [
  { year: "1884", event: "Fondation de Monnaie" },
  { year: "1990", event: "Expansion des services industriels" },
  { year: "2014", event: "Création de Monnaie France S.A.S." },
  { year: "2024", event: "140 ans d'excellence" },
];

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Sécurité",
    description: "La sécurité de nos collaborateurs est notre priorité absolue sur chaque chantier.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    title: "Environnement",
    description: "Engagement ISO 14001 pour minimiser notre impact environnemental.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "Qualité",
    description: "Certifications ISO 9001 et ACQPA garantissant l'excellence de nos prestations.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Bien-être",
    description: "Le bien-être de nos travailleurs au cœur de notre culture d'entreprise familiale.",
  },
];

export default function About() {
  return (
    <section id="apropos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">
              Notre Histoire
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
              Plus de <span className="text-accent">140 ans</span> de
              savoir-faire industriel
            </h2>
            <p className="mt-6 text-steel-light text-lg leading-relaxed">
              Fondée en 1884, Monnaie S.A. allie depuis plus de 140 ans un
              savoir-faire technique industriel à une culture d&apos;entreprise
              familiale. Société principale du groupe belge DECUBE S.A., nous
              sommes actifs dans les domaines techniques de l&apos;électricité, du
              génie civil et de la plasturgie.
            </p>
            <p className="mt-4 text-steel-light text-lg leading-relaxed">
              Avec 230 collaborateurs qualifiés et une filiale en France depuis
              2014, nous intervenons sur les chantiers les plus exigeants
              d&apos;Europe, des centrales nucléaires aux monuments emblématiques.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-surface hover:bg-surface-dark transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary text-sm">
                      {value.title}
                    </h4>
                    <p className="text-steel-light text-xs mt-1 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Timeline */}
          <div className="relative">
            <div className="bg-primary rounded-3xl p-10 lg:p-12">
              <h3 className="text-white text-2xl font-bold mb-8">
                Moments Clés
              </h3>
              <div className="space-y-0">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="relative flex gap-6 pb-8 last:pb-0">
                    {/* Timeline line */}
                    {index < milestones.length - 1 && (
                      <div className="absolute left-[19px] top-10 bottom-0 w-px bg-white/10" />
                    )}
                    {/* Dot */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                    </div>
                    <div>
                      <span className="text-accent font-bold text-lg">
                        {milestone.year}
                      </span>
                      <p className="text-white/70 mt-1">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative element */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="text-5xl font-bold text-accent">DECUBE</div>
                  <div className="text-white/50 text-sm">
                    Groupe familial belge
                    <br />
                    actif dans les domaines techniques
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
