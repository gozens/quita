import React from "react";
import DefaultLayout from "../layouts/Default";
import { useArticle } from "../services/useArticles";
import CommentSection from "../components/CommentSection";
import LikeButton from "../components/LikeButton";

interface ArticlePageProps {
  articleId: string;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ articleId = "3" }) => {
  const { data: article, loading, error } = useArticle(articleId);

  if (loading) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-quita-brown animate-fade-in">
          <h1 className="text-2xl font-bold font-serif mb-4">
            Chargement de l'article...
          </h1>
        </div>
      </DefaultLayout>
    );
  }
  if (error || !article) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-quita-brown animate-fade-in">
          <h1 className="text-4xl font-bold font-serif mb-4">
            Article non trouvé
          </h1>
          <p>L'article que vous cherchez n'existe pas ou a été supprimé.</p>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="relative min-h-screen pb-2">
        <div className="container mx-auto px-2 sm:px-4 px-12 py-4 max-w-7xl animate-fade-in">
          {/* Bloc image + résumé */}
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            {/* Texte à gauche */}
            <div className="bg-white/90 rounded-3xl shadow-2xl p-8 flex-1 flex flex-col justify-center backdrop-blur-md">
              <h1 className="text-3xl md:text-4xl font-bold font-serif text-quita-ochre mb-4 leading-tight drop-shadow-lg">
                {article.title}
              </h1>
              <p className="text-xs md:text-sm text-quita-brown/70 italic mb-3">
                Publié le{" "}
                <span className="text-quita-ochre font-semibold">
                  {new Date(article.published_at).toLocaleDateString()}
                </span>{" "}
                par <span className="font-semibold">{article.author}</span>
              </p>
              <p className="text-base md:text-lg text-quita-brown/90 font-sans mb-2">
                {article.excerpt ||
                  "Découvrez notre article sur ce sujet passionnant, retraçant les faits marquants et les lieux emblématiques liés au thème traité."}
              </p>
            </div>

            {/* Image à droite */}
            <div className="flex-1 flex items-center justify-center">
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-56 md:h-80 object-cover rounded-2xl shadow-tour-strong border-4 border-quita-sand transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* Contenu */}
          <article className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-tour-card border border-quita-sand">
            {/* Corps de l’article */}
            <div className="prose prose-lg prose-p:mb-4 prose-headings:text-quita-brown text-quita-brown font-sans leading-relaxed mb-8 max-w-none">
              <p>{article.content}</p>
              <p>
                <span className="text-quita-ochre font-semibold">Astuce :</span>{" "}
                Utilisez le style <code>prose</code> pour une meilleure
                lisibilité.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {[...article.cities, ...article.personalities].map((tag) => (
                <span
                  key={tag}
                  className="inline-block bg-quita-ochre/10 text-quita-ochre text-xs font-semibold px-3 py-1 rounded-full shadow-tour-card border border-quita-ochre/30 hover:bg-quita-ochre/20 transition-all duration-200 cursor-pointer"
                  aria-label={`Tag ${tag}`}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Like */}
            <div className="flex items-center space-x-4 mb-10">
              <LikeButton initialLikes={article.likes.length} />
              <span className="text-sm text-quita-brown/70">
                Aimez cet article !
              </span>
            </div>

            {/* Commentaires */}
            <CommentSection comments={article.comments} />
          </article>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ArticlePage;
