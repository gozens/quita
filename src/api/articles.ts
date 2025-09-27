import type { Article } from "../types";
export const articles: Article[] = [
  {
    id: "3",
    title: "L'émergence de Yamoussoukro comme hub éducatif",
    content:
      "Yamoussoukro se transforme en un centre éducatif majeur grâce à ses universités et centres de recherche. Le gouvernement y investit massivement pour former une nouvelle génération de leaders ivoiriens.",
    image_url: "/public/abidjan/categrale.jpg",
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
    id: "7",
    title: "San Pedro : un port en pleine expansion",
    content:
      "San Pedro connaît une croissance rapide grâce à ses infrastructures portuaires modernisées. Cela renforce son rôle dans le commerce régional et international.",
    image_url:
      "https://images.unsplash.com/photo-1563971208894-76a62dcac4f2?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-08",
    author: "Admin Quita",
    likes: [],
    comments: [],
    personalities: [],
    cities: ["San Pedro"],
  },
  {
    id: "8",
    title: "L’artisanat ivoirien à l’honneur à Korhogo",
    content:
      "Korhogo accueille une grande foire artisanale mettant en valeur les traditions sénoufos. Le textile, la sculpture et la peinture y sont particulièrement représentés.",
    image_url:
      "https://images.unsplash.com/photo-1598935882621-eede44aab8d9?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-06",
    author: "Bintou Diabaté",
    likes: [{ id: "l6", user_id: "user6" }],
    comments: [],
    personalities: [],
    cities: ["Korhogo"],
  },
  {
    id: "9",
    title: "L’impact du numérique dans l'agriculture",
    content:
      "Des startups ivoiriennes développent des plateformes pour améliorer les rendements agricoles grâce à l’intelligence artificielle et aux données climatiques.",
    image_url:
      "https://images.unsplash.com/photo-1596861904072-fc4b2f73c6f4?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-04",
    author: "Admin Quita",
    likes: [{ id: "l7", user_id: "user7" }],
    comments: [],
    personalities: ["Sidi Touré"],
    cities: ["Daloa", "Bouaké"],
  },
  {
    id: "10",
    title: "La jeunesse ivoirienne et l’innovation technologique",
    content:
      "Les jeunes Ivoiriens se lancent dans la création de startups innovantes dans la fintech, l’e-commerce et la cybersécurité, dynamisant l’économie numérique.",
    image_url:
      "https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-03",
    author: "Linda Yao",
    likes: [],
    comments: [
      {
        id: "c4",
        pseudo: "TechnoFan",
        content: "On veut plus de soutien gouvernemental !",
        ip_address: "192.168.1.80",
        created_at: "2025-08-03",
      },
    ],
    personalities: [],
    cities: ["Abidjan"],
  },
  {
    id: "11",
    title: "Les traditions culinaires de la Côte d’Ivoire",
    content:
      "La gastronomie ivoirienne, riche et variée, séduit de plus en plus à l'international. L’attiéké, le foutou et le kedjenou font leur chemin dans les restaurants du monde entier.",
    image_url:
      "https://images.unsplash.com/photo-1589308078052-8d1731b16390?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-08-01",
    author: "Admin Quita",
    likes: [],
    comments: [],
    personalities: [],
    cities: [],
  },
  {
    id: "12",
    title: "La diaspora ivoirienne : un moteur de développement",
    content:
      "Les Ivoiriens de la diaspora investissent de plus en plus dans leur pays d’origine, que ce soit dans l'immobilier, l’éducation ou la santé. Leur rôle devient central dans la transformation du pays.",
    image_url:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1080&q=80",
    published_at: "2025-07-30",
    author: "Admin Quita",
    likes: [{ id: "l8", user_id: "user8" }],
    comments: [],
    personalities: [],
    cities: [],
  },
];

// Fonction pour simuler la récupération d'un article par son ID
export const getArticleById = (id: string): Article | undefined => {
  return articles.find((article) => article.id === id);
};
// Fonction pour simuler la récupération de tous les articles
export const getAllArticles = (): Article[] => {
  return articles;
};
