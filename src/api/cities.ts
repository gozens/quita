import type { City } from "../types";

export const cities: City[] = [
  {
    id: "1",
    name: "Abidjan",
    region_id: "1", // Lagunes
    population: "5 000 000",
    image_url: "https://images.unsplash.com/photo-1509099836639-18ba1795216d",
    description:
      "Capitale économique de la Côte d’Ivoire, connue pour ses quartiers dynamiques et son port autonome.",
  },
  {
    id: "2",
    name: "Yamoussoukro",
    region_id: "4", // Vallée du Bandama
    population: "355 000",
    image_url: "/public/yamoussoukro/basilique.jpg",
    description:
      "Capitale politique de la Côte d’Ivoire, célèbre pour la Basilique Notre-Dame de la Paix.",
  },
  {
    id: "3",
    name: "San Pedro",
    region_id: "5", // Bas-Sassandra
    population: "270 000",
    image_url: "https://images.unsplash.com/photo-1563971208894-76a62dcac4f2",
    description:
      "Deuxième port du pays, San Pedro joue un rôle stratégique dans l’exportation du cacao.",
  },
  {
    id: "4",
    name: "Korhogo",
    region_id: "2", // Savanes
    population: "300 000",
    image_url: "https://images.unsplash.com/photo-1598935882621-eede44aab8d9",
    description:
      "Centre culturel des Sénoufos, réputé pour son artisanat et ses traditions ancestrales.",
  },
  {
    id: "5",
    name: "Daloa",
    region_id: "4", // Vallée du Bandama
    population: "245 000",
    image_url: "https://images.unsplash.com/photo-1596861904072-fc4b2f73c6f4",
    description:
      "Ville commerçante du centre-ouest, au cœur de la production de cacao.",
  },
  {
    id: "6",
    name: "Bouaké",
    region_id: "4", // Vallée du Bandama
    population: "540 000",
    image_url: "https://images.unsplash.com/photo-1604335399103-2897d0e6653b",
    description:
      "Deuxième plus grande ville du pays, centre universitaire et commercial.",
  },
];

export const getCityById = (id: string): City | undefined => {
  return cities.find((city) => city.id === id);
};

export const getAllCities = (): City[] => {
  return cities;
};

// Optionnel : récupérer les villes d'une région spécifique
export const getCitiesByRegion = (region_id: string): City[] => {
  return cities.filter((city) => city.region_id === region_id);
};
