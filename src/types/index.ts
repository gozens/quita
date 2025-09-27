// src/api/data.ts

export interface Comment {
  id: string;
  pseudo: string;
  content: string;
  ip_address: string;
  created_at: string;
}

export interface Like {
  id: string;
  user_id: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  image_url: string;
  published_at: string;
  author: string;
  // Données de relations (fictives)
  likes: Like[];
  comments: Comment[];
  personalities: string[];
  cities: string[];
}

export interface News {
  id: string;
  title: string;
  content: string;
  image_url: string;
  published_at: string;
  city: string; // Lien vers la ville
}

export interface Location {
  id: string;
  name: string;
  type: "ville" | "région" | "commune";
  description: string;
  image_url: string;
  population?: string;
  points_of_interest?: string[];
  gallery?: string[];
  events?: string[];
  quote?: string;
}
export interface Personality {
  id: string;
  name: string;
  birth_date: string;
  death_date?: string;
  biography: string;
  image_url: string;
  notable_works?: string[];
  quotes?: string[];
  related_locations?: string[]; // IDs des lieux associés
}

export type Region = {
  id: string;
  name: string;
  country_id: string;
};

export type City = {
  id: string;
  name: string;
  region_id: string;
  population: string;
  image_url: string; //ajouter à la bd
  description: string; //ajouter à la bd
};
