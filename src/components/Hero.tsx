"use client";

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with industrial theme */}
      <div className="absolute inset-0 bg-primary-dark">
        {/* Geometric industrial shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-primary-light/20 blur-3xl" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />
          {/* Diagonal accent lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="100%" x2="60%" y2="0" stroke="#d4a017" strokeWidth="1" />
            <line x1="20%" y1="100%" x2="80%" y2="0" stroke="#d4a017" strokeWidth="0.5" />
            <line x1="40%" y1="100%" x2="100%" y2="0" stroke="#d4a017" strokeWidth="0.5" />
          </svg>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                Depuis 1884 &mdash; Plus de 140 ans d&apos;expertise
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight animate-fade-in-up delay-100">
              Peintures{" "}
              <span className="text-accent">Industrielles</span>
              <br />& Revêtements{" "}
              <span className="text-accent">Spéciaux</span>
            </h1>

            <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed animate-fade-in-up delay-200">
              Spécialistes en traitement anticorrosion, peinture en grandes
              hauteurs et revêtements techniques. De l&apos;Atomium de Bruxelles à
              la Philharmonie de Paris, nous protégeons les structures qui
              comptent.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10 animate-fade-in-up delay-300">
              <a
                href="#services"
                className="bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/25 hover:-translate-y-0.5 text-center"
              >
                Nos Services
              </a>
              <a
                href="#contact"
                className="border-2 border-white/20 hover:border-accent text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:bg-white/5 text-center"
              >
                Contactez-nous
              </a>
            </div>
          </div>

          {/* Right side - Stats cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-in delay-400">
            <StatCard number="140+" label="Années d'expertise" accent />
            <StatCard number="230" label="Collaborateurs" />
            <StatCard number="6" label="Domaines d'activité" />
            <StatCard number="2" label="Pays (BE & FR)" accent />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

function StatCard({
  number,
  label,
  accent = false,
}: {
  number: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`p-6 rounded-2xl backdrop-blur-sm border transition-all hover:scale-105 ${
        accent
          ? "bg-accent/10 border-accent/20"
          : "bg-white/5 border-white/10"
      }`}
    >
      <div
        className={`text-4xl font-bold mb-2 ${
          accent ? "text-accent" : "text-white"
        }`}
      >
        {number}
      </div>
      <div className="text-white/60 text-sm font-medium">{label}</div>
    </div>
  );
}
