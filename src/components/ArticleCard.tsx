// src/components/ArticleCard.tsx

import * as React from "react";
import type { Article } from "../types";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <Card className="bg-quita-sand/80 shadow-tour-card rounded-2xl overflow-hidden hover:scale-[1.03] hover:shadow-tour-strong transition-all duration-400 animate-fade-in border border-quita-sand/40">
      <div className="relative">
        <img
          className="w-full h-48 object-cover rounded-t-2xl"
          src={article.image_url}
          alt={`Image de l'article sur ${article.title}`}
          loading="lazy"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {article.cities?.map((city: string) => (
            <Badge
              key={city}
              variant="secondary"
              className="bg-quita-ochre/80 text-white shadow-tour-card"
            >
              {city}
            </Badge>
          ))}
        </div>
      </div>
      <CardHeader className="pb-0">
        <CardTitle>
          <h3 className="text-xl md:text-2xl font-serif text-quita-brown font-bold leading-tight drop-shadow">
            {article.title}
          </h3>
        </CardTitle>
      </CardHeader>
      <div className="px-6 pb-6 flex flex-col gap-3">
        <p className="text-quita-brown/80 font-sans leading-relaxed text-sm md:text-base line-clamp-3">
          {article.content}
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {article.personalities?.map((personality: string) => (
            <Badge
              key={personality}
              variant="outline"
              className="border-quita-ochre text-quita-ochre"
            >
              {personality}
            </Badge>
          ))}
        </div>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-xs text-quita-brown/60 italic">
            Publié le {new Date(article.published_at).toLocaleDateString()} par{" "}
            {article.author}
          </span>
          <Button
            asChild
            variant="default"
            size="sm"
            className="bg-quita-ochre text-white rounded-full px-4 py-2 font-bold text-xs shadow-tour-card hover:bg-quita-brown/90 transition"
          >
            <a
              href={`/articles/${article.id}`}
              aria-label={`Lire l'article ${article.title}`}
            >
              Lire la suite
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ArticleCard;
