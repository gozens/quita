// src/api/personalities.ts

export interface Personality {
  id: string;
  name: string;
  profession: string;
  bio: string;
  image_url: string;
}

export const personalities: Personality[] = [
  {
    id: "felix-houphouet-boigny",
    name: "Félix Houphouët-Boigny",
    profession: "Homme politique, Premier Président",
    bio: "Père fondateur de la Côte d'Ivoire moderne et son premier président, de 1960 à 1993. Surnommé \"Le Sage\", il a joué un rôle crucial dans le processus d'indépendance et dans la stabilité du pays.",
    image_url: "/public/abidjan/categrale.jpg",
  },
  {
    id: "didier-drogba",
    name: "Didier Drogba",
    profession: "Footballeur",
    bio: "Légende du football ivoirien et mondial, Didier Drogba est l'un des sportifs les plus célèbres du pays. Il est connu pour ses exploits avec le club de Chelsea et son rôle de capitaine en équipe nationale.",
    image_url: "/public/abidjan/categrale.jpg",
  },
  {
    id: "alpha-blondy",
    name: "Alpha Blondy",
    profession: "Chanteur de reggae",
    bio: "Artiste de renommée internationale, Alpha Blondy est une icône du reggae. Ses chansons engagées sur la paix, la justice et la politique ont fait de lui un porte-parole écouté en Afrique et dans le monde entier.",
    image_url: "/public/abidjan/categrale.jpg",
  },
];

export const getAllPersonalities = (): Personality[] => {
  return personalities;
};

export const getPersonalityById = (id: string): Personality | undefined => {
  return personalities.find((p) => p.id === id);
};
