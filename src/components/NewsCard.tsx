// src/components/NewsCard.tsx

import * as React from "react";
import { Link } from "@inertiajs/react";
import type { News } from "../types";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface NewsCardProps {
  news: News;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  return (
    <Card className="bg-white/90 shadow-tour-card rounded-2xl overflow-hidden hover:scale-[1.03] hover:shadow-tour-strong transition-all duration-400 animate-fade-in border border-quita-sand/40">
      <div className="relative">
        <img
          className="w-full h-48 object-cover rounded-t-2xl"
          src={news.image_url}
          alt={`Image de l'actualité sur ${news.title}`}
          loading="lazy"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge
            variant="secondary"
            className="bg-quita-ochre/80 text-white shadow-tour-card"
          >
            {news.city}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-0">
        <CardTitle>
          <h3 className="text-xl md:text-2xl font-serif text-quita-ochre font-bold leading-tight drop-shadow">
            {news.title}
          </h3>
        </CardTitle>
      </CardHeader>
      <div className="px-6 pb-6 flex flex-col gap-3">
        <p className="text-quita-brown/80 font-sans leading-relaxed text-sm md:text-base line-clamp-3">
          {news.content}
        </p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-xs text-quita-brown/60 italic">
            {new Date(news.published_at).toLocaleDateString()}
          </span>
          <Button
            asChild
            variant="default"
            size="sm"
            className="bg-quita-ochre text-white rounded-full px-4 py-2 font-bold text-xs shadow-tour-card hover:bg-quita-brown/90 transition"
          >
            <Link
              href={`/news/${news.id}`}
              aria-label={`Lire l'actualité ${news.title}`}
            >
              Lire la suite
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default NewsCard;
