import { useState, useEffect } from "react";
import type { Location } from "../types";

import { getAllLocations, getLocationById } from "../api/locations";

// Hook pour récupérer tous les lieux
export function useLocations() {
  const [data, setData] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getAllLocations());
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement des lieux.");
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
      setData(getLocationById(id));
      setLoading(false);
    } catch (e) {
      setError("Erreur lors du chargement du lieu.");
      setLoading(false);
    }
  }, [id]);

  return { data, loading, error };
}
