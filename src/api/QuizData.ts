// src/api/quizData.ts

export interface Answer {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  questionText: string;
  image_url?: string;
  answers: Answer[];
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
  city_id: string;
}

export const quizzes: Quiz[] = [
  {
    id: "1",
    title: "Quiz sur Abidjan",
    city_id: "abidjan",
    questions: [
      {
        id: "q1",
        image_url: "sf/sdsf",
        questionText: "Quel surnom est souvent donné à la ville d'Abidjan ?",
        answers: [
          { id: "a1", text: "La ville de l'amour", isCorrect: false },
          { id: "a2", text: "La Perle des Lagunes", isCorrect: true },
          { id: "a3", text: "La capitale du Soleil", isCorrect: false },
          { id: "a4", text: "La ville des Lumières", isCorrect: false },
        ],
      },
      {
        id: "q2",
        image_url: "sf/sdsf",
        questionText: "Quel est l'un des ponts les plus célèbres d'Abidjan ?",
        answers: [
          { id: "a5", text: "Le Pont de l'Amitié", isCorrect: false },
          { id: "a6", text: "Le Pont Charles de Gaulle", isCorrect: false },
          { id: "a7", text: "Le Pont Félix Houphouët-Boigny", isCorrect: true },
          { id: "a8", text: "Le Pont du 25 juillet", isCorrect: false },
        ],
      },
      {
        id: "q3",
        questionText:
          "Quel quartier d'Abidjan est connu pour être le centre des affaires ?",
        image_url: "sf/sdsf",
        answers: [
          { id: "a9", text: "Yopougon", isCorrect: false },
          { id: "a10", text: "Treichville", isCorrect: false },
          { id: "a11", text: "Le Plateau", isCorrect: true },
          { id: "a12", text: "Cocody", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Quiz sur San-Pédro",
    city_id: "san-pedro",
    questions: [
      {
        id: "q4",
        image_url: "sf/sdsf",
        questionText: "Quel est l'un des principaux atouts de San-Pédro ?",
        answers: [
          { id: "a13", text: "Son désert aride", isCorrect: false },
          { id: "a14", text: "Son port en eaux profondes", isCorrect: true },
          { id: "a15", text: "Ses montagnes enneigées", isCorrect: false },
          { id: "a16", text: "Ses forêts tropicales", isCorrect: false },
        ],
      },
    ],
  },
];

// Fonction pour simuler la récupération d'un quiz par son ID
export const getQuizById = (id: string): Quiz | undefined => {
  return quizzes.find((quiz) => quiz.id === id);
};

// Fonction pour simuler la récupération de tous les quiz
export const getAllQuizzes = (): Quiz[] => {
  return quizzes;
};
