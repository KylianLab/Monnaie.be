"use client";

const projects = [
  {
    name: "Atomium",
    location: "Bruxelles, Belgique",
    category: "Grandes Hauteurs",
    description: "Traitement anticorrosion et peinture de la structure emblématique de Bruxelles.",
    gradient: "from-blue-600 to-blue-900",
  },
  {
    name: "Philharmonie de Paris",
    location: "Paris, France",
    category: "Grandes Hauteurs",
    description: "Peinture industrielle de la salle de concert conçue par Jean Nouvel.",
    gradient: "from-amber-600 to-amber-900",
  },
  {
    name: "Dalton Terror",
    location: "Walibi, Belgique",
    category: "Structures Métalliques",
    description: "Traitement anticorrosion de l'attraction phare du parc d'amusement.",
    gradient: "from-red-600 to-red-900",
  },
  {
    name: "Gare du Hainaut",
    location: "Province de Hainaut",
    category: "Infrastructure",
    description: "Travaux de peinture de grande envergure sur cette gare ferroviaire majeure.",
    gradient: "from-emerald-600 to-emerald-900",
  },
  {
    name: "Chantier de Cheratte",
    location: "Cheratte, Belgique",
    category: "Industrie",
    description: "Collaboration avec Belgium Coatings pour le traitement des structures industrielles.",
    gradient: "from-violet-600 to-violet-900",
  },
  {
    name: "Réseau Haute Tension",
    location: "Belgique & France",
    category: "Électrique",
    description: "Traitement anticorrosion sur pylônes et stations 6kV à 400kV.",
    gradient: "from-cyan-600 to-cyan-900",
  },
];

export default function Projects() {
  return (
    <section id="realisations" className="py-24 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">
            Portfolio
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Nos Réalisations Emblématiques
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto text-lg">
            Des monuments iconiques aux infrastructures critiques, nous
            intervenons sur les projets les plus ambitieux d&apos;Europe.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
              />

              {/* Content */}
              <div className="relative p-8 h-64 flex flex-col justify-between">
                <div>
                  <span className="inline-block bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium px-3 py-1 rounded-full border border-white/10">
                    {project.category}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-white/60 text-sm mt-1">
                    {project.location}
                  </p>
                  <p className="text-white/50 text-sm mt-3 line-clamp-2 group-hover:text-white/70 transition-colors">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
