export interface News {
  id: string;
  title: string;
  content: string;
  image_url: string;
  published_at: string;
  city: string; // Lien vers la ville
}

// Tableau de données fictives pour les actualités
export const news: News[] = [
  {
    id: "n1",
    title: "Nouveau Marché artisanal inauguré à Grand-Bassam",
    content:
      "Un nouveau marché artisanal a été inauguré ce week-end, offrant un espace dynamique aux artisans locaux pour exposer leurs créations. L'événement a attiré de nombreux visiteurs, curieux de découvrir les textiles, sculptures et bijoux traditionnels.",
    image_url: "/public/abidjan/categrale.jpg",
    published_at: "2025-08-28",
    city: "Grand-Bassam",
  },
  {
    id: "n2",
    title: "Fête annuelle du quartier de Cocody",
    content:
      "La fête annuelle de Cocody a battu son plein, avec des spectacles de danse, des concerts et des stands de nourriture locale. Célébrant l'esprit communautaire, l'événement a renforcé les liens entre les habitants de ce quartier emblématique.",
    image_url: "/public/abidjan/categrale.jpg",
    published_at: "2025-08-27",
    city: "Cocody",
  },
];

export const getAllNews = (): News[] => {
  return news;
};

export const getNewsById = (id: string): News | undefined => {
  return news.find((newsItem) => newsItem.id === id);
};
