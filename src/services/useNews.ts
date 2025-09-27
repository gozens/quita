import { useState, useEffect } from "react";
import type { News } from "../types";

import { getAllNews, getNewsById } from "../api/news";

// Hook pour récupérer tous les news
export function useNews() {
  const [data, setData] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getAllNews());
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement des news.");
      setLoading(false);
    }
  }, []);

  return { data, loading, error };
}

// Hook pour récupérer un lieu par ID
export function useLocation(id: string) {
  const [data, setData] = useState<Location | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getNewsById(id));
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement de l'news.");
      setLoading(false);
    }
  }, [id]);

  return { data, loading, error };
}
