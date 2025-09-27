import type { Region } from "../types";

export const regions: Region[] = [
  {
    id: "1",
    name: "Lagunes",
    country_id: "CI",
  },
  {
    id: "2",
    name: "Savanes",
    country_id: "CI",
  },
  {
    id: "3",
    name: "Montagnes",
    country_id: "CI",
  },
  {
    id: "4",
    name: "Vallée du Bandama",
    country_id: "CI",
  },
  {
    id: "5",
    name: "Bas-Sassandra",
    country_id: "CI",
  },
  {
    id: "6",
    name: "Denguélé",
    country_id: "CI",
  },
  {
    id: "7",
    name: "Woroba",
    country_id: "CI",
  },
];

export const getRegionById = (id: string): Region | undefined => {
  return regions.find((region) => region.id === id);
};

export const getAllRegions = (): Region[] => {
  return regions;
};
