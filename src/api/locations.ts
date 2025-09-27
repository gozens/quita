// src/api/locations.ts

import type { Location } from "../types";

export const locations: Location[] = [
  {
    id: "abidjan",
    name: "Abidjan",
    type: "ville",
    description:
      "Capitale économique de la Côte d'Ivoire, connue pour ses lagunes, ses gratte-ciels, et sa vie nocturne animée. C'est le centre culturel et financier du pays.",
    image_url: "/public/abidjan/categrale.jpg",
    population: "+5 millions d'habitants",
    points_of_interest: [
      "La Pyramide",
      "La Cathédrale Saint-Paul",
      "Le Plateau (quartier d'affaires)",
      "Le parc national du Banco",
      "La plage d'Assinie (proche)",
    ],
    gallery: [
      "public/abidjan/La-Pyramide.webp",
      "public/abidjan/categrale.jpg",
      "public/abidjan/maisongouv.jpg",
    ],
    events: [
      "Festival des musiques urbaines d’Anoumabo (FEMUA)",
      "Marché des Arts du Spectacle Africain (MASA)",
    ],
    quote: "Abidjan est le poumon économique de l'Afrique de l'Ouest.",
  },
  {
    id: "grand-bassam",
    name: "Grand-Bassam",
    type: "ville",
    description:
      "Ancienne capitale coloniale, Grand-Bassam est un site du patrimoine mondial de l'UNESCO. Elle est célèbre pour son architecture coloniale, ses plages et son artisanat.",
    image_url: "/public/abidjan/categrale.jpg",
    population: "~100 000 habitants",
    points_of_interest: [
      "Quartier France (UNESCO)",
      "Musée national du costume",
      "Plages de Grand-Bassam",
    ],
    gallery: [
      "public/abidjan/statut_entree_bassam.jpg",
      "public/abidjan/Statut-de-la-Liberté..-1024x624.jpg",
    ],
    events: ["Festival des arts et cultures de Grand-Bassam"],
    quote: "Grand-Bassam, entre histoire et océan.",
  },
  {
    id: "yopougon",
    name: "Yopougon",
    type: "commune",
    description:
      'La plus grande commune d\'Abidjan, surnommée "Yop City". C\'est un centre de la vie populaire, connu pour ses "maquis" (restaurants en plein air) et son ambiance festive.',
    image_url: "/public/abidjan/categrale.jpg",
    population: ">1,5 million d'habitants",
    points_of_interest: [
      "Maquis populaires",
      "Marché de Yopougon",
      "Espace Ficgayo",
    ],
    gallery: ["public/abidjan/photo1jpg.jpg"],
    events: ["Fête de la bière de Yopougon"],
    quote: "Yop City, capitale de l'ambiance !",
  },
];

export const getAllLocations = (): Location[] => {
  return locations;
};

export const getLocationById = (id: string): Location | undefined => {
  return locations.find((loc) => loc.id === id);
};
