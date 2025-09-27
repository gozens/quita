// src/components/cards/LocationCard.tsx

import * as React from "react";
import { Link } from "@inertiajs/react";
import type { Location } from "../types";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface LocationCardProps {
  location: Location;
}

const LocationCard: React.FC<LocationCardProps> = ({ location }) => {
  return (
    <Card className="bg-quita-sand/90 shadow-tour-card rounded-2xl overflow-hidden hover:scale-[1.03] hover:shadow-tour-strong transition-all duration-400 animate-fade-in border border-quita-sand/40">
      <div className="relative">
        <img
          className="w-full h-48 object-cover rounded-t-2xl"
          src={location.image_url}
          alt={`Image de ${location.name}`}
          loading="lazy"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge
            variant="secondary"
            className="bg-quita-ochre/80 text-white shadow-tour-card"
          >
            {location.type}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-0">
        <CardTitle>
          <h3 className="text-xl md:text-2xl font-serif text-quita-brown font-bold leading-tight drop-shadow">
            {location.name}
          </h3>
        </CardTitle>
      </CardHeader>
      <div className="px-6 pb-6 flex flex-col gap-3">
        <p className="text-quita-brown/80 font-sans leading-relaxed text-sm md:text-base line-clamp-3">
          {location.description}
        </p>
        {location.quote && (
          <blockquote className="italic text-quita-ochre text-center border-l-4 border-quita-ochre pl-4">
            « {location.quote} »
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
              href={`/locations/${location.id}`}
              aria-label={`Découvrir ${location.name}`}
            >
              Découvrir
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default LocationCard;
