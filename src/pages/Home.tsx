// src/pages/Home.tsx
import React from "react";
import { articles } from "../api/data";
import DefaultLayout from "../layouts/Default";
import ArticleCard from "../components/ArticleCard";

const Home: React.FC = () => {
  return (
    <DefaultLayout>
      <div className="relative min-h-screen pb-16">
        {/* Overlay décoratif */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-40 bg-gradient-to-b from-quita-ochre/30 to-transparent" />
        </div>
        {/* Bandeau d'accueil */}
        <div
          className="z-10 w-full bg-cover bg-center py-24 text-white animate-fade-in rounded-b-3xl shadow-2xl backdrop-blur-md"
          style={{ backgroundImage: "url('/abidjan/ciel1.jpg')" }}
        >
          <h1 className="text-5xl md:text-6xl font-serif text-center drop-shadow-lg animate-slide-up tracking-tight">
            Bienvenue sur Quita
            <br />
            <span className="text-quita-ochre font-bold">
              Voyagez à travers nos régions !
            </span>
          </h1>
        </div>
        {/* Présentation Côte d'Ivoire */}
        <section className="relative z-10 container mx-auto flex flex-col md:flex-row items-center gap-8 my-12 p-8 rounded-3xl shadow-2xl animate-fade-in backdrop-blur-md bg-white/90">
          <img
            src="/img/ci.webp"
            alt="Carte de la Côte d'Ivoire"
            className="w-full md:w-1/3 rounded-xl object-cover shadow-tour-strong"
          />
          <div className="flex-1 prose max-w-none">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-quita-ochre font-serif">
              Découvrir la Côte d'Ivoire
            </h2>
            <p className="text-lg text-quita-brown/80">
              Située en Afrique de l’Ouest, la Côte d’Ivoire est un pays riche
              de sa diversité culturelle, de ses paysages variés et de son
              hospitalité légendaire. Des plages paradisiaques d’Assinie aux
              montagnes de Man, en passant par l’effervescence d’Abidjan, chaque
              région offre une expérience unique.
            </p>
            <ul className="mt-4 text-base text-quita-brown/70">
              <li>Capitale économique : Abidjan</li>
              <li>Capitale politique : Yamoussoukro</li>
              <li>Langue officielle : Français</li>
              <li>Population : environ 29 millions d’habitants</li>
              <li>
                Monuments emblématiques : La Basilique de Yamoussoukro, La
                Pyramide, La Mosquée du Plateau...
              </li>
            </ul>
            <blockquote className="italic text-quita-ochre border-l-4 border-quita-ochre pl-4 mt-4">
              « Terre d’hospitalité, la Côte d’Ivoire vous accueille à bras
              ouverts ! »
            </blockquote>
          </div>
        </section>
        {/* Section chiffres clés */}
        <section className="relative z-10 container mx-auto my-8 p-8 bg-quita-sand/80 rounded-3xl shadow-2xl flex flex-wrap justify-center gap-8 animate-fade-in backdrop-blur-md">
          <div className="relative flex flex-between">
            <div className="text-center">
              <div className="text-4xl font-bold text-quita-ochre">
                322 463 km²
              </div>
              <div className="text-quita-brown">Superficie</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-quita-ochre">31</div>
              <div className="text-quita-brown">Régions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-quita-ochre">+60</div>
              <div className="text-quita-brown">Langues</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-quita-ochre">2</div>
              <div className="text-quita-brown">Sites UNESCO</div>
            </div>
          </div>

          <div className="">          
            <h2 className="text-2xl font-bold mb-6 text-quita-ochre font-serif text-center">
              Galerie photos
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { src: "/abidjan/La-Pyramide.webp", alt: "La Pyramide" },
                {
                  src: "/abidjan/Statut-de-la-Liberté..-1024x624.jpg",
                  alt: "Statut de la Liberté",
                },
                { src: "/assinie/1.jpeg", alt: "Assinie" },
                { src: "/korhogo/1.jpg", alt: "Korhogo" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="aspect-[16/10] w-full rounded-3xl overflow-hidden bg-quita-sand shadow-tour-card transition-all duration-300 hover:scale-[1.06] hover:shadow-tour-strong group"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Carte interactive ou accès rapide régions */}
        <section className="relative z-10 container mx-auto my-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-quita-ochre font-serif text-center">
            Explorer les régions
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              className="bg-quita-ochre text-white px-6 py-3 rounded-full hover:bg-quita-brown transition shadow-tour-card font-semibold focus:outline-none focus:ring-2 focus:ring-quita-ochre"
              aria-label="Explorer Abidjan"
            >
              Abidjan
            </button>
            <button className="bg-quita-ochre text-white px-6 py-3 rounded-full hover:bg-quita-brown transition shadow-tour-card font-semibold">
              Bouaké
            </button>
            <button className="bg-quita-ochre text-white px-6 py-3 rounded-full hover:bg-quita-brown transition shadow-tour-card font-semibold">
              San Pedro
            </button>
            <button className="bg-quita-ochre text-white px-6 py-3 rounded-full hover:bg-quita-brown transition shadow-tour-card font-semibold">
              Korhogo
            </button>
            {/* ...autres régions... */}
          </div>
        </section>
        {/* Section personnalités */}
        <section className="relative z-10 container mx-auto my-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-quita-ochre font-serif text-center">
            Personnalités emblématiques
          </h2>
          <div className="flex flex-wrap gap-6 justify-center">
            <div className="bg-white rounded-3xl shadow-tour-card p-6 w-64 animate-slide-up">
              <img
                src="/img/avartar.png"
                alt="Personnalité"
                className="w-24 h-24 rounded-full mx-auto mb-4 shadow-tour-strong"
              />
              <div className="text-center font-semibold text-quita-brown text-lg">
                Nom Prénom
              </div>
              <div className="text-center text-sm text-quita-ochre">
                Titre ou domaine
              </div>
            </div>
            {/* ...autres personnalités... */}
          </div>
        </section>
        {/* Section témoignages */}
        <section className="relative z-10 container mx-auto my-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-quita-ochre font-serif text-center">
            Ils ont visité la Côte d'Ivoire
          </h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            <blockquote className="bg-quita-sand/80 p-6 rounded-3xl shadow-tour-card italic border-l-4 border-quita-ochre animate-slide-up max-w-xl mx-auto">
              « Un pays magnifique, des gens chaleureux et des paysages à couper
              le souffle ! »
              <div className="text-right font-semibold mt-2">
                — Voyageur anonyme
              </div>
            </blockquote>
            {/* ...autres témoignages... */}
          </div>
        </section>
        {/* Section événements à venir */}
        <section className="relative z-10 container mx-auto my-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-quita-ochre font-serif text-center">
            Événements à venir
          </h2>
          <ul className="list-disc pl-5 text-quita-brown text-lg">
            <li>Festival des Masques de Man – Octobre</li>
            <li>Fêtes de l’Indépendance – 7 août</li>
            <li>Festival des musiques urbaines d’Anoumabo (FEMUA)</li>
            {/* ...autres événements... */}
          </ul>
        </section>
        {/* Section articles */}
        <div className="relative z-10 container mx-auto p-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-quita-ochre font-serif text-center">
            Articles récents
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
        {/* Call to action */}
        <div className="relative z-10 container mx-auto my-12 text-center animate-fade-in">
          <a
            href="/locations"
            className="inline-block px-10 py-4 bg-quita-ochre text-white text-xl font-bold rounded-full shadow-tour-card hover:bg-quita-brown transition focus:outline-none focus:ring-2 focus:ring-quita-ochre"
            aria-label="Explorer toutes les régions"
          >
            Explorer toutes les régions
          </a>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default Home;
