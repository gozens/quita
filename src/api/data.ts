import type { Article } from "../types";
export const articles: Article[] = [
  {
    id: "1",
    title: "Le développement économique d'Abidjan",
    content:
      "Le développement économique de la ville continue d'attirer des investissements internationaux, boostant les secteurs de la technologie et de la finance. Les initiatives gouvernementales favorisent un climat d'affaires dynamique, promettant un avenir prospère pour la métropole.",
    image_url:
      "https://images.unsplash.com/photo-1628155985160-c3d31b25a3a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0MjY3MDF8MHwxfHNlYXJjaHwyMHx8QWJpZGphbnxlbnwwfHx8fDE3MjM4NDIwMzF8MA&ixlib=rb-4.0.3&q=80&w=1080",
    published_at: "2025-08-17",
    author: "Admin Quita",
    likes: [
      { id: "l1", user_id: "user1" },
      { id: "l2", user_id: "user2" },
    ],
    comments: [
      {
        id: "c1",
        pseudo: "Voyageur",
        content: "Très intéressant ! J'adore cette ville.",
        ip_address: "192.168.1.1",
        created_at: "2025-08-17",
      },
    ],
    personalities: ["Alassane Ouattara"],
    cities: ["Abidjan"],
  },
  {
    id: "2",
    title: "La richesse culturelle du Nord-Est",
    content:
      "La région du Nord-Est est un véritable carrefour de cultures et de traditions. Ses musées, festivals et sites historiques attirent des visiteurs du monde entier. Les artisans locaux préservent des savoir-faire ancestraux, créant des œuvres uniques qui racontent l'histoire de la région.",
    image_url:
      "https://images.unsplash.com/photo-1549880468-f9b5c3d4a415?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0MjY3MDF8MHwxfHNlYXJjaHwyMHx8c3RhbXBpbmd8ZW58MHx8fHwxNzIzODQyMDcwfDA&ixlib=rb-4.0.3&q=80&w=1080",
    published_at: "2025-08-15",
    author: "Admin Quita",
    likes: [],
    comments: [],
    personalities: [],
    cities: [],
  },
  {
    id: "3",
    title: "L'émergence de Yamoussoukro comme hub éducatif",
    content:
      "Yamoussoukro se transforme en un centre éducatif majeur grâce à ses universités et centres de recherche. Le gouvernement y investit massivement pour former une nouvelle génération de leaders ivoiriens.",
    image_url:
      "https://images.unsplash.com/photo-1581090700227-1e8b65a8db9c?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-14",
    author: "Marie Konan",
    likes: [{ id: "l3", user_id: "user3" }],
    comments: [
      {
        id: "c2",
        pseudo: "ÉtudiantCurieux",
        content: "Enfin ! Yamoussoukro est mise en lumière.",
        ip_address: "192.168.1.10",
        created_at: "2025-08-14",
      },
    ],
    personalities: ["Félix Houphouët-Boigny"],
    cities: ["Yamoussoukro"],
  },
  {
    id: "4",
    title: "Les femmes dans l'entrepreneuriat ivoirien",
    content:
      "De plus en plus de femmes ivoiriennes créent des entreprises innovantes. Leur impact sur l'économie locale est significatif, notamment dans l’agriculture, la tech et la mode.",
    image_url:
      "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-12",
    author: "Fatou Traoré",
    likes: [{ id: "l4", user_id: "user4" }],
    comments: [],
    personalities: ["Kandia Camara"],
    cities: ["Bouaké", "Abidjan"],
  },
  {
    id: "5",
    title: "Tourisme écologique dans le parc de Taï",
    content:
      "Le parc national de Taï, classé patrimoine mondial de l’UNESCO, attire les amoureux de la nature. Des efforts de conservation y sont menés pour protéger une biodiversité unique en Afrique de l’Ouest.",
    image_url:
      "https://images.unsplash.com/photo-1611175694985-f1b59fc84b88?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-10",
    author: "Admin Quita",
    likes: [],
    comments: [],
    personalities: [],
    cities: ["Taï"],
  },
  {
    id: "6",
    title: "La montée de la scène musicale urbaine ivoirienne",
    content:
      "Le coupé-décalé évolue avec de nouveaux artistes qui fusionnent les genres. La musique urbaine ivoirienne séduit maintenant bien au-delà des frontières.",
    image_url:
      "https://images.unsplash.com/photo-1603545942278-f69c0e68a6a2?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-09",
    author: "Alex Koffi",
    likes: [{ id: "l5", user_id: "user5" }],
    comments: [
      {
        id: "c3",
        pseudo: "BeatMaker225",
        content: "Force aux artistes locaux !",
        ip_address: "192.168.1.50",
        created_at: "2025-08-09",
      },
    ],
    personalities: ["DJ Arafat"],
    cities: ["Abidjan"],
  },
];

// src/api/data.ts

// ... (Gardons les interfaces existantes pour Article, Comment, Like, etc.)

export interface News {
  id: string;
  title: string;
  content: string;
  image_url: string;
  published_at: string;
  city: string; // Lien vers la ville
}

// Tableau de données fictives pour les actualités
// export const news: News[] = [
//   {
//     id: "n1",
//     title: "Nouveau Marché artisanal inauguré à Grand-Bassam",
//     content:
//       "Un nouveau marché artisanal a été inauguré ce week-end, offrant un espace dynamique aux artisans locaux pour exposer leurs créations. L'événement a attiré de nombreux visiteurs, curieux de découvrir les textiles, sculptures et bijoux traditionnels.",
//     image_url:
//       "https://images.unsplash.com/photo-1598460627258-0050e0f39e3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0MjY3MDF8MHwxfHNlYXJjaHwxNXx8bWFya2V0JTIwc2hvcHxlbnwwfHx8fDE3MjMzNjAyODN8MA&ixlib=rb-4.0.3&q=80&w=1080",
//     published_at: "2025-08-28",
//     city: "Grand-Bassam",
//   },
//   {
//     id: "n2",
//     title: "Fête annuelle du quartier de Cocody",
//     content:
//       "La fête annuelle de Cocody a battu son plein, avec des spectacles de danse, des concerts et des stands de nourriture locale. Célébrant l'esprit communautaire, l'événement a renforcé les liens entre les habitants de ce quartier emblématique.",
//     image_url:
//       "https://images.unsplash.com/photo-1621643194071-70e28f237123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0MjY3MDF8MHwxfHNlYXJjaHwxNXx8Y29jb2R5JTIwZmVzdGl2YWx8ZW58MHx8fHwxNzIzMzYwMjkzfDA&ixlib=rb-4.0.3&q=80&w=1080",
//     published_at: "2025-08-27",
//     city: "Cocody",
//   },
// ];

// Nouvelle fonction pour récupérer toutes les actualités
export const getAllNews = (): News[] => {
  return news;
};

// Nouvelle fonction pour récupérer une actualité par son ID
export const getNewsById = (id: string): News | undefined => {
  return news.find((n) => n.id === id);
};
// Fonction pour simuler la récupération d'un article par son ID
export const getArticleById = (id: string): Article | undefined => {
  return articles.find((article) => article.id === id);
};
