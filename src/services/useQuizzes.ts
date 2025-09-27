import { useState, useEffect } from "react";
import type { Quiz } from "../api/QuizData";
import { getAllQuizzes, getQuizById } from "../api/QuizData";

// Hook pour récupérer tous les quizzes
export function useQuizzes() {
  const [data, setData] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getAllQuizzes());
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement des quizzes.");
      setLoading(false);
    }
  }, []);

  return { data, loading, error };
}

// Hook pour récupérer un quiz par ID
export function useQuiz(id: string) {
  const [data, setData] = useState<Quiz | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getQuizById(id));
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement du quiz.");
      setLoading(false);
    }
  }, [id]);

  return { data, loading, error };
}
