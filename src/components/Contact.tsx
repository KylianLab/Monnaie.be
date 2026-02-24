"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Contact Info */}
          <div>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">
              Contact
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
              Parlons de votre{" "}
              <span className="text-accent">projet</span>
            </h2>
            <p className="mt-6 text-steel-light text-lg leading-relaxed">
              Que ce soit pour un traitement anticorrosion, de la peinture en
              grandes hauteurs ou des revêtements industriels, notre équipe est
              à votre écoute pour étudier vos besoins.
            </p>

            <div className="mt-10 space-y-6">
              {/* Address Belgium */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-primary">
                    Siège Belgique
                  </h4>
                  <p className="text-steel-light mt-1">
                    Quai du Pont Canal 3 B
                    <br />
                    7110 Strépy-Bracquegnies
                    <br />
                    Belgique
                  </p>
                </div>
              </div>

              {/* Address France */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-primary">
                    Filiale France
                  </h4>
                  <p className="text-steel-light mt-1">
                    Monnaie France S.A.S.
                    <br />
                    Région de Bordeaux
                    <br />
                    France
                  </p>
                </div>
              </div>

              {/* Enterprise number */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-primary">
                    N&deg; d&apos;entreprise
                  </h4>
                  <p className="text-steel-light mt-1">BE 0437.908.181</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-surface rounded-3xl p-8 lg:p-10">
            <h3 className="text-xl font-bold text-primary mb-6">
              Demande de devis gratuit
            </h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstname"
                    className="block text-sm font-medium text-steel mb-1.5"
                  >
                    Prénom
                  </label>
                  <input
                    type="text"
                    id="firstname"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-primary placeholder:text-steel-light/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                    placeholder="Jean"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastname"
                    className="block text-sm font-medium text-steel mb-1.5"
                  >
                    Nom
                  </label>
                  <input
                    type="text"
                    id="lastname"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-primary placeholder:text-steel-light/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                    placeholder="Dupont"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-steel mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-primary placeholder:text-steel-light/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                  placeholder="jean.dupont@entreprise.be"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-steel mb-1.5"
                >
                  Entreprise
                </label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-primary placeholder:text-steel-light/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                  placeholder="Nom de votre entreprise"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-steel mb-1.5"
                >
                  Service souhaité
                </label>
                <select
                  id="service"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                >
                  <option value="">Sélectionnez un service</option>
                  <option value="industrie">Peinture Industrielle</option>
                  <option value="hauteurs">Grandes Hauteurs</option>
                  <option value="batiment">Peinture Bâtiment</option>
                  <option value="anticorrosion">Traitement Anticorrosion</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-steel mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-primary placeholder:text-steel-light/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-light text-white py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5"
              >
                Envoyer la demande
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
