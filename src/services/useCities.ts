import { useState, useEffect } from "react";
import type { City } from "../types";

import { getAllCities, getCityById } from "../api/cities";

// Hook pour récupérer tous les Cities
export function useCities() {
  const [data, setData] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getAllCities());
      setLoading(false);
    } catch {
      setError("Erreur lors du chargement des Cities.");
      setLoading(false);
    }
  }, []);

  return { data, loading, error };
}

// Hook pour récupérer un City par ID
export function useCity(id: string) {
  const [data, setData] = useState<City | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getCityById(id));
      setLoading(false);
    } catch {
      setError("Erreur lors du chargement de la ville.");
      setLoading(false);
    }
  }, [id]);

  return { data, loading, error };
}
