// src/components/cards/PersonalityCard.tsx

import * as React from "react";
import { Link } from "@inertiajs/react";
import type { Personality } from "../types";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface PersonalityCardProps {
  personality: Personality;
}

const PersonalityCard: React.FC<PersonalityCardProps> = ({ personality }) => {
  return (
    <Card className="bg-white/90 shadow-tour-card rounded-2xl overflow-hidden hover:scale-[1.03] hover:shadow-tour-strong transition-all duration-400 animate-fade-in border border-quita-sand/40">
      <div className="relative">
        <img
          className="w-full h-48 object-cover rounded-t-2xl"
          src={personality.image_url}
          alt={`Image de ${personality.name}`}
          loading="lazy"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {personality.notable_works?.map((work: string) => (
            <Badge
              key={work}
              variant="secondary"
              className="bg-quita-ochre/80 text-white shadow-tour-card"
            >
              {work}
            </Badge>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <h3 className="text-xl font-serif text-white font-bold mb-1 drop-shadow">
            {personality.name}
          </h3>
        </div>
      </div>
      <CardHeader className="pb-0">
        <CardTitle>
          <span className="text-xs text-quita-brown/60 italic">
            {personality.birth_date}
            {personality.death_date ? ` - ${personality.death_date}` : ""}
          </span>
        </CardTitle>
      </CardHeader>
      <div className="px-6 pb-6 flex flex-col gap-3">
        <p className="text-quita-brown/80 font-sans leading-relaxed text-sm md:text-base line-clamp-3">
          {personality.biography}
        </p>
        {personality.quotes?.length && (
          <blockquote className="italic text-quita-ochre text-center border-l-4 border-quita-ochre pl-4">
            « {personality.quotes?.[0]} »
          </blockquote>
        )}
        <div className="mt-4 flex justify-end">
          <Button
            asChild
            variant="default"
            size="sm"
            className="bg-quita-ochre text-white rounded-full px-6 py-2 font-bold text-sm shadow-tour-card hover:bg-quita-brown/90 transition"
          >
            <Link
              href={`/personalities/${personality.id}`}
              aria-label={`Découvrir ${personality.name}`}
            >
              Découvrir
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PersonalityCard;
