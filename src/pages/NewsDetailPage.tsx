import React from "react";
import { getNewsById } from "../api/news";
import DefaultLayout from "../layouts/Default";
import { Link } from "@inertiajs/react";

interface NewsDetailPageProps {
  newsId: string;
}

const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ newsId = "n1" }) => {
  const newsItem = getNewsById(newsId);

  if (!newsItem) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-gray-600">
          <h1 className="text-4xl font-bold font-serif text-quita-brown mb-4">
            Actualité non trouvée
          </h1>
          <p>L'actualité que vous cherchez n'existe pas ou a été supprimée.</p>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="relative min-h-screen bg-gradient-to-br from-quita-sand/60 via-white/80 to-quita-ochre/30 pb-16">
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          {/* Bouton retour */}
          <div className="mb-6">
            <Link
              href="/news"
              className="inline-block py-3 px-8 bg-quita-ochre text-white font-bold rounded-full text-base hover:bg-quita-brown transition duration-300 shadow-tour-card focus:outline-none focus:ring-2 focus:ring-quita-ochre"
              aria-label="Retour aux actualités"
            >
              ← Retour aux actualités
            </Link>
          </div>

          {/* Image principale avec badge */}
          <div className="mb-10 rounded-3xl overflow-hidden shadow-2xl relative group">
            <img
              src={newsItem.image_url}
              alt={newsItem.title}
              className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-quita-ochre/90 text-white text-xs font-bold px-4 py-2 rounded-full shadow-tour-card">
                {newsItem.city}
              </span>
              <span className="bg-white/90 text-quita-brown text-xs font-semibold px-4 py-2 rounded-full shadow-tour-card">
                {new Date(newsItem.published_at).toLocaleDateString("fr-FR", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* Contenu de l'article */}
          <article className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-tour-card">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-quita-ochre leading-tight mb-6 text-center drop-shadow-lg">
              {newsItem.title}
            </h1>

            <blockquote className="text-lg text-quita-ochre italic text-center mb-8">
              « Découvrez l’actualité marquante de {newsItem.city} »
            </blockquote>

            <div className="text-lg font-sans leading-relaxed text-quita-brown space-y-6">
              <p>{newsItem.content}</p>
              <p className="text-quita-brown/80 text-base">
                Cet article met en lumière les événements récents dans la ville
                de{" "}
                <span className="font-semibold text-quita-brown">
                  {newsItem.city}
                </span>
                . Restez informé en consultant régulièrement nos actualités.
              </p>
            </div>
          </article>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default NewsDetailPage;
