import { useState, useEffect } from "react";
import type { Article } from "../types";

import { getAllArticles, getArticleById } from "../api/articles";

// Hook pour récupérer tous les articles
export function useArticles() {
  const [data, setData] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getAllArticles());
      setLoading(false);
    } catch {
      setError("Erreur lors du chargement des articles.");
      setLoading(false);
    }
  }, []);

  return { data, loading, error };
}

// Hook pour récupérer un article par ID
export function useArticle(id: string) {
  const [data, setData] = useState<Article | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getArticleById(id));
      setLoading(false);
    } catch {
      setError("Erreur lors du chargement de l'article.");
      setLoading(false);
    }
  }, [id]);

  return { data, loading, error };
}
