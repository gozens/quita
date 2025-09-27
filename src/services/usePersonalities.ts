import { useState, useEffect } from "react";
import type { Personality } from "../api/personalities";
import { getAllPersonalities, getPersonalityById } from "../api/personalities";

// Hook pour récupérer toutes les personnalités
export function usePersonalities() {
  const [data, setData] = useState<Personality[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getAllPersonalities());
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement des personnalités.");
      setLoading(false);
    }
  }, []);

  return { data, loading, error };
}

// Hook pour récupérer une personnalité par ID
export function usePersonality(id: string) {
  const [data, setData] = useState<Personality | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getPersonalityById(id));
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement de la personnalité.");
      setLoading(false);
    }
  }, [id]);

  return { data, loading, error };
}
