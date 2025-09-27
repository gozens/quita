// src/pages/NewsPage.tsx
import React, { useState } from "react";
import DefaultLayout from "../layouts/Default";
import NewsCard from "../components/NewsCard";
import { useNews } from "../services/useNews";

const NewsPage: React.FC = () => {
  const { data: allNews, loading, error } = useNews();
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState<string | null>(null);

  // Coup de cœur : la première actualité (ou selon un critère)
  const featured = allNews[0];

  // Liste des villes uniques pour les filtres
  const cities = Array.from(
    new Set(allNews.map((n) => n.city).filter(Boolean))
  );

  // Filtrage par recherche et ville
  const filteredNews = allNews.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase());
    const matchesCity = cityFilter ? n.city === cityFilter : true;
    return matchesSearch && matchesCity;
  });

  if (loading) {
    return (
      <DefaultLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-quita-sand/60 via-white/80 to-quita-ochre/30">
          <div className="bg-white/90 rounded-2xl shadow-2xl p-8 max-w-xl mx-auto text-center backdrop-blur-md">
            <h1 className="text-3xl font-bold font-serif text-quita-brown mb-4 drop-shadow-lg">
              Chargement des actualités...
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
              Erreur lors du chargement des actualités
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
        <div className="relative z-10 p-8 backdrop-blur-md">
          <h1 className="text-5xl md:text-6xl font-bold font-serif text-quita-ochre mb-8 text-center drop-shadow-lg">
            Actualités locales
          </h1>

          {/* Coup de cœur */}
          {featured && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-quita-ochre mb-4 text-center font-serif">
                À la une
              </h2>
              <div className="max-w-2xl mx-auto">
                <NewsCard news={featured} />
              </div>
            </div>
          )}

          {/* Barre de recherche et filtres */}
          <div className="container max-width-4xl bg-white/90 px-2 py-4 rounded-xl shadow-xl">
          
            <div className="flex flex-col md:flex-row items-center gap-4 mb-8 justify-between">
              <input
                type="text"
                placeholder="Rechercher une actualité..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-1/3 px-5 py-3 border border-quita-sand rounded-full focus:outline-none focus:ring-2 focus:ring-quita-ochre text-lg shadow-tour-card"
              />
              <div className="flex gap-2 flex-wrap mt-2 md:mt-0">
                <button
                  className={`px-5 py-2 rounded-full border text-base font-semibold transition shadow-tour-card ${
                    cityFilter === null
                      ? "bg-quita-ochre text-white"
                      : "bg-white text-quita-brown border-quita-ochre"
                  }`}
                  onClick={() => setCityFilter(null)}
                >
                  Toutes les villes
                </button>
                {cities.map((city) => (
                  <button
                    key={city}
                    className={`px-5 py-2 rounded-full border text-base font-semibold transition shadow-tour-card ${
                      cityFilter === city
                        ? "bg-quita-ochre text-white"
                        : "bg-white text-quita-brown border-quita-ochre"
                    }`}
                    onClick={() => setCityFilter(city)}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Nombre d'actualités */}
            <div className="mb-4 text-quita-brown text-md text-right">
              {filteredNews.length} actualit
              {filteredNews.length > 1 ? "és" : "é"} trouv
              {filteredNews.length > 1 ? "ées" : "ée"}
            </div>

            {/* Grille responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((news) => (
                <NewsCard key={news.id} news={news} />
              ))}
            </div>
            {filteredNews.length === 0 && (
              <div className="text-center text-quita-brown/60 mt-8">
                Aucune actualité ne correspond à votre recherche.
              </div>
            )}
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default NewsPage;
