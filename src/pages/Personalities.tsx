// src/pages/Personalities.tsx

import React, { useState } from "react";
import DefaultLayout from "../layouts/Default";
import PersonalityCard from "../components/PersonalityCard";
import { usePersonalities } from "../services/usePersonalities";

const Personalities: React.FC = () => {
  const { data: allPersonalities, loading, error } = usePersonalities();
  const [search, setSearch] = useState("");
  const [professionFilter, setProfessionFilter] = useState<string | null>(null);

  // Professions uniques pour les filtres
  const professions = Array.from(
    new Set(allPersonalities.map((p) => p.profession))
  );

  // Filtrage par recherche et profession
  const filteredPersonalities = allPersonalities.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.bio.toLowerCase().includes(search.toLowerCase());
    const matchesProfession = professionFilter
      ? p.profession === professionFilter
      : true;
    return matchesSearch && matchesProfession;
  });

  if (loading) {
    return (
      <DefaultLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-quita-sand/60 via-white/80 to-quita-ochre/30">
          <div className="bg-white/90 rounded-2xl shadow-2xl p-8 max-w-xl mx-auto text-center backdrop-blur-md">
            <h1 className="text-3xl font-bold font-serif text-quita-brown mb-4 drop-shadow-lg">
              Chargement des personnalités...
            </h1>
          </div>
        </div>
      </DefaultLayout>
    );
  }
  if (error) {
    return (
      <DefaultLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-quita-sand/60 via-white/80 to-quita-ochre/30">
          <div className="bg-white/90 rounded-2xl shadow-2xl p-8 max-w-xl mx-auto text-center backdrop-blur-md">
            <h1 className="text-3xl font-bold font-serif mb-4 text-red-600 drop-shadow-lg">
              Erreur lors du chargement des personnalités
            </h1>
            <p className="text-quita-brown/80">{error}</p>
          </div>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="container mx-auto px-1 py-2 max-w-6xl">
        <div className="relative z-10 bg-white/90 rounded-2xl shadow-2xl p-8 backdrop-blur-md">
          <h1 className="text-5xl md:text-6xl font-bold font-serif text-quita-ochre mb-8 text-center drop-shadow-lg">
            Grandes personnalités de Côte d'Ivoire
          </h1>

          {/* Barre de recherche et filtres */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-8 justify-between">
            <input
              type="text"
              placeholder="Rechercher une personnalité..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/3 px-5 py-3 border border-quita-sand rounded-full focus:outline-none focus:ring-2 focus:ring-quita-ochre text-lg shadow-tour-card"
            />
            <div className="flex gap-2 flex-wrap mt-2 md:mt-0">
              <button
                className={`px-5 py-2 rounded-full border text-base font-semibold transition shadow-tour-card ${
                  professionFilter === null
                    ? "bg-quita-ochre text-white"
                    : "bg-white text-quita-brown border-quita-ochre"
                }`}
                onClick={() => setProfessionFilter(null)}
              >
                Toutes professions
              </button>
              {professions.map((profession) => (
                <button
                  key={profession}
                  className={`px-5 py-2 rounded-full border text-base font-semibold transition shadow-tour-card ${
                    professionFilter === profession
                      ? "bg-quita-ochre text-white"
                      : "bg-white text-quita-brown border-quita-ochre"
                  }`}
                  onClick={() => setProfessionFilter(profession)}
                >
                  {profession}
                </button>
              ))}
            </div>
          </div>

          {/* Nombre de personnalités */}
          <div className="mb-4 text-quita-brown text-md text-right">
            {filteredPersonalities.length} personnalité
            {filteredPersonalities.length > 1 ? "s" : ""} trouvée
            {filteredPersonalities.length > 1 ? "s" : ""}
          </div>

          {/* Grille responsive */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPersonalities.map((personality) => (
              <PersonalityCard
                key={personality.id}
                personality={personality}
              />
            ))}
          </div>
          {filteredPersonalities.length === 0 && (
            <div className="text-center text-quita-brown/60 mt-8">
              Aucune personnalité ne correspond à votre recherche.
            </div>
          )}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default Personalities;
