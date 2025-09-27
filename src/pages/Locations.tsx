// src/pages/Locations.tsx

import React from "react";
import DefaultLayout from "../layouts/Default";
import LocationCard from "../components/LocationCard";
import { useState } from "react";
import { useLocations } from "../services/useLocations";

const Locations: React.FC = () => {
  const { data: allLocations, loading, error } = useLocations();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);

  // Coup de cœur : la première localité (ou selon un critère)
  const featured = allLocations[0];

  // Filtrage par recherche et type
  const filteredLocations = allLocations.filter((loc) => {
    const matchesSearch =
      loc.name.toLowerCase().includes(search.toLowerCase()) ||
      loc.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter ? loc.type === typeFilter : true;
    return matchesSearch && matchesType;
  });

  // Types uniques pour les filtres
  const types = Array.from(new Set(allLocations.map((l) => l.type)));

  if (loading) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-gray-600">
          <h1 className="text-2xl font-bold font-serif text-quita-brown mb-4">
            Chargement des localités...
          </h1>
        </div>
      </DefaultLayout>
    );
  }
  if (error) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-red-600">
          <h1 className="text-2xl font-bold font-serif mb-4">
            Erreur lors du chargement des localités
          </h1>
          <p>{error}</p>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="relative container mx-auto px-2 py-4 max-w-6xl">
          <h1 className="text-5xl md:text-6xl font-bold font-serif text-quita-ochre mb-8 text-center drop-shadow-lg">
            Découvrez la Côte d'Ivoire
          </h1>

          {/* Coup de cœur */}
          {featured && (
            <div className="flex flex-col mb-4">
              <h2 className="text-2xl font-bold text-quita-ochre mb-4 text-center font-serif">
                Coup de cœur
              </h2>
              <div className="max-w-2xl mx-auto flex flex-start">
                <LocationCard location={featured} />
              </div>
            </div>
          )}

          {/* Barre de recherche et filtres */}
          <div className="px-4 py-6 bg-grey/80">
            <div className="flex flex-col md:flex-row items-center gap-4 mb-8 justify-between">
              <input
                type="text"
                placeholder="Rechercher une localité..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-1/3 px-5 py-3 border border-quita-sand rounded-full focus:outline-none focus:ring-2 focus:ring-quita-ochre text-lg shadow-tour-card"
              />
              <div className="flex gap-2 flex-wrap mt-2 md:mt-0">
                <button
                  className={`px-5 py-2 rounded-full border text-base font-semibold transition shadow-tour-card ${
                    typeFilter === null
                      ? "bg-quita-ochre text-white"
                      : "bg-white text-quita-brown border-quita-ochre"
                  }`}
                  onClick={() => setTypeFilter(null)}
                >
                  Tous
                </button>
                {types.map((type) => (
                  <button
                    key={type}
                    className={`px-5 py-2 rounded-full border text-base font-semibold transition shadow-tour-card ${
                      typeFilter === type
                        ? "bg-quita-ochre text-white"
                        : "bg-white text-quita-brown border-quita-ochre"
                    }`}
                    onClick={() => setTypeFilter(type)}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Nombre de localités */}
            <div className="mb-4 text-quita-brown text-md text-right">
              {filteredLocations.length} localité
              {filteredLocations.length > 1 ? "s" : ""} trouvée
              {filteredLocations.length > 1 ? "s" : ""}
            </div>

            {/* Grille responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredLocations.map((location) => (
                <LocationCard key={location.id} location={location} />
              ))}
            </div>
            {filteredLocations.length === 0 && (
              <div className="text-center text-quita-brown/60 mt-8">
                Aucune localité ne correspond à votre recherche.
              </div>
            )}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default Locations;
