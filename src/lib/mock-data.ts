export interface Country {
  id: string
  name: string
  population: number
  language: string
  currency: string
  continent: string
  timezone: string
}

export interface Region {
  id: string
  name: string
  countryId: string
}

export interface City {
  id: string
  name: string
  population: number
  regionId: string
}

export interface Commune {
  id: string
  name: string
  cityId: string
}

export interface Personality {
  id: string
  firstName: string
  lastName: string
  nickname?: string
  type: string
  biography: string
  birthDate: string
  cityId: string
  imageUrl?: string
}

export interface Article {
  id: string
  title: string
  content: string
  imageUrl: string
  publishedAt: string
  slug: string
  personalities: string[]
  cities: string[]
  communes: string[]
  likesCount: number
  commentsCount: number
}

export interface Comment {
  id: string
  articleId: string
  pseudo: string
  content: string
  createdAt: string
}

export interface Quiz {
  id: string
  title: string
  cityId: string
  questions: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  question: string
  answers: QuizAnswer[]
}

export interface QuizAnswer {
  id: string
  answer: string
  isCorrect: boolean
}

// Mock data
export const mockCountries: Country[] = [
  {
    id: "1",
    name: "France",
    population: 67000000,
    language: "Français",
    currency: "Euro",
    continent: "Europe",
    timezone: "CET",
  },
]

export const mockRegions: Region[] = [
  { id: "1", name: "Île-de-France", countryId: "1" },
  { id: "2", name: "Provence-Alpes-Côte d'Azur", countryId: "1" },
  { id: "3", name: "Nouvelle-Aquitaine", countryId: "1" },
  { id: "4", name: "Occitanie", countryId: "1" },
]

export const mockCities: City[] = [
  { id: "1", name: "Paris", population: 2161000, regionId: "1" },
  { id: "2", name: "Marseille", population: 861635, regionId: "2" },
  { id: "3", name: "Bordeaux", population: 254436, regionId: "3" },
  { id: "4", name: "Toulouse", population: 471941, regionId: "4" },
]

export const mockPersonalities: Personality[] = [
  {
    id: "1",
    firstName: "Victor",
    lastName: "Hugo",
    nickname: "Le grand écrivain",
    type: "Écrivain",
    biography: "Victor Hugo est un poète, dramaturge, prosateur, romancier et dessinateur romantique français.",
    birthDate: "1802-02-26",
    cityId: "1",
    imageUrl: "/victor-hugo-portrait.jpg",
  },
  {
    id: "2",
    firstName: "Paul",
    lastName: "Cézanne",
    nickname: "Le père de l'art moderne",
    type: "Peintre",
    biography: "Paul Cézanne est un peintre français, membre du mouvement impressionniste.",
    birthDate: "1839-01-19",
    cityId: "2",
    imageUrl: "/paul-cezanne-portrait.jpg",
  },
]

export const mockArticles: Article[] = [
  {
    id: "1",
    title: "Les trésors cachés de Montmartre",
    content: "Découvrez les secrets du quartier emblématique de Paris, de ses ruelles pavées à ses artistes de rue...",
    imageUrl: "/montmartre-paris-streets-cobblestone.jpg",
    publishedAt: "2024-01-15T10:00:00Z",
    slug: "tresors-caches-montmartre",
    personalities: ["1"],
    cities: ["1"],
    communes: [],
    likesCount: 42,
    commentsCount: 8,
  },
  {
    id: "2",
    title: "La Provence et ses lavandes",
    content: "Un voyage olfactif à travers les champs de lavande provençaux et leur histoire millénaire...",
    imageUrl: "/provence-lavender-fields-purple-landscape.jpg",
    publishedAt: "2024-01-10T14:30:00Z",
    slug: "provence-lavandes",
    personalities: ["2"],
    cities: ["2"],
    communes: [],
    likesCount: 67,
    commentsCount: 12,
  },
  {
    id: "3",
    title: "Bordeaux, capitale du vin",
    content: "Explorez l'histoire viticole de Bordeaux et ses châteaux prestigieux...",
    imageUrl: "/bordeaux-wine-vineyards-ch-teau.jpg",
    publishedAt: "2024-01-05T16:45:00Z",
    slug: "bordeaux-capitale-vin",
    personalities: [],
    cities: ["3"],
    communes: [],
    likesCount: 89,
    commentsCount: 15,
  },
]

export const mockComments: Comment[] = [
  {
    id: "1",
    articleId: "1",
    pseudo: "Marie_Parisienne",
    content: "Magnifique article ! J'habite Montmartre depuis 10 ans et j'ai encore appris des choses.",
    createdAt: "2024-01-16T09:30:00Z",
  },
  {
    id: "2",
    articleId: "1",
    pseudo: "TouristeCurieux",
    content: "Merci pour ces conseils, je vais visiter ces lieux lors de mon prochain séjour à Paris !",
    createdAt: "2024-01-16T14:20:00Z",
  },
]

export const mockQuizzes: Quiz[] = [
  {
    id: "1",
    title: "Connaissez-vous bien Paris ?",
    cityId: "1",
    questions: [
      {
        id: "1",
        question: "Quel monument parisien mesure 324 mètres de hauteur ?",
        answers: [
          { id: "1", answer: "Tour Eiffel", isCorrect: true },
          { id: "2", answer: "Arc de Triomphe", isCorrect: false },
          { id: "3", answer: "Notre-Dame", isCorrect: false },
          { id: "4", answer: "Sacré-Cœur", isCorrect: false },
        ],
      },
      {
        id: "2",
        question: "Dans quel arrondissement se trouve Montmartre ?",
        answers: [
          { id: "5", answer: "16ème", isCorrect: false },
          { id: "6", answer: "18ème", isCorrect: true },
          { id: "7", answer: "20ème", isCorrect: false },
          { id: "8", answer: "1er", isCorrect: false },
        ],
      },
      {
        id: "3",
        question: "Quel fleuve traverse Paris ?",
        answers: [
          { id: "9", answer: "La Loire", isCorrect: false },
          { id: "10", answer: "La Seine", isCorrect: true },
          { id: "11", answer: "Le Rhône", isCorrect: false },
          { id: "12", answer: "La Garonne", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Les secrets de Marseille",
    cityId: "2",
    questions: [
      {
        id: "4",
        question: "Quel est le plat traditionnel marseillais ?",
        answers: [
          { id: "13", answer: "La bouillabaisse", isCorrect: true },
          { id: "14", answer: "La ratatouille", isCorrect: false },
          { id: "15", answer: "La cassoulet", isCorrect: false },
          { id: "16", answer: "La choucroute", isCorrect: false },
        ],
      },
      {
        id: "5",
        question: "Comment appelle-t-on les habitants de Marseille ?",
        answers: [
          { id: "17", answer: "Les Marseillois", isCorrect: true },
          { id: "18", answer: "Les Marseillais", isCorrect: false },
          { id: "19", answer: "Les Phocéens", isCorrect: false },
          { id: "20", answer: "Les Provençaux", isCorrect: false },
        ],
      },
    ],
  },
]
