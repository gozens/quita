// src/pages/QuizzesPage.tsx
import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import DefaultLayout from "../layouts/Default";
import { useQuizzes } from "../services/useQuizzes";
import { locations } from "../api/locations";
import { Quiz, Location } from "../types";

const QuizzesPage: React.FC = () => {
  const { data: allQuizzes, loading, error } = useQuizzes();
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState<string | null>(null);

  // Liste des villes uniques pour les filtres
  const cities = Array.from(
    new Set(allQuizzes.map((q) => q.city_id).filter(Boolean))
  );

  // Filtrage par recherche et ville
  const filteredQuizzes = allQuizzes.filter((q) => {
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase());
    const matchesCity = cityFilter ? q.city_id === cityFilter : true;
    return matchesSearch && matchesCity;
  });

  // Trouver l'image d'illustration (ville ou première question)
  const getQuizImage = (quiz: Quiz) => {
    const city: Location | undefined = locations.find(
      (l) => l.id === quiz.city_id
    );
    if (city && city.image_url) return city.image_url;
    const firstImg = quiz.questions.find((q) => q.image_url)?.image_url;
    return firstImg || "public/img/ci.webp";
  };

  if (loading) {
    return (
      <DefaultLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-quita-sand/60 via-white/80 to-quita-ochre/30">
          <div className="bg-white/90 rounded-2xl shadow-2xl p-8 max-w-xl mx-auto text-center backdrop-blur-md">
            <h1 className="text-3xl font-bold font-serif text-quita-brown mb-4 drop-shadow-lg">
              Chargement des quiz...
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
              Erreur lors du chargement des quiz
            </h1>
            <p className="text-quita-brown/80">{error}</p>
          </div>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="container mx-auto px-2 py-4 max-w-7xl">
        <div className="relative z-10 bg-white/90 rounded-2xl shadow-2xl p-8 backdrop-blur-md">
          <h1 className="text-5xl md:text-6xl font-bold font-serif text-quita-ochre mb-8 text-center drop-shadow-lg">
            Testez vos connaissances !
          </h1>

          {/* Barre de recherche et filtres */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-8 justify-between">
            <input
              type="text"
              placeholder="Rechercher un quiz..."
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
                  {locations.find((l) => l.id === city)?.name || city}
                </button>
              ))}
            </div>
          </div>

          {/* Nombre de quiz */}
          <div className="mb-4 text-quita-brown text-md text-right">
            {filteredQuizzes.length} quiz
            {filteredQuizzes.length > 1 ? "zes" : ""} trouvé
            {filteredQuizzes.length > 1 ? "s" : ""}
          </div>

          {/* Grille responsive avec image et résumé */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl border border-quita-sand/30 flex flex-col"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={getQuizImage(quiz)}
                    alt={quiz.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-quita-ochre/90 text-white text-xs font-bold px-4 py-1 rounded-full shadow">
                    {locations.find((l) => l.id === quiz.city_id)?.name ||
                      quiz.city_id}
                  </span>
                </div>
                <div className="p-6 text-center flex-1 flex flex-col justify-between">
                  <h3 className="text-2xl font-serif text-quita-ochre font-bold mb-2">
                    {quiz.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {quiz.questions.length} question
                    {quiz.questions.length > 1 ? "s" : ""}
                  </p>
                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                    {quiz.questions[0]?.questionText}
                  </p>
                  <Link
                    href={`/quizzes/${quiz.id}`}
                    className="inline-block py-2 px-6 bg-quita-ochre text-white font-bold rounded-full text-sm hover:bg-opacity-90 transition duration-300"
                  >
                    Commencer
                  </Link>
                </div>
              </div>
            ))}
          </div>
          {filteredQuizzes.length === 0 && (
            <div className="text-center text-quita-brown/60 mt-8">
              Aucun quiz ne correspond à votre recherche.
            </div>
          )}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default QuizzesPage;
