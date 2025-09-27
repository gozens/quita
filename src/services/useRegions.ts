import { useState, useEffect } from "react";
import type { Region } from "../types";

import { getAllRegions, getRegionById } from "../api/regions";

// Hook pour récupérer tous les Regions
export function useRegions() {
  const [data, setData] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getAllRegions());
      setLoading(false);
    } catch {
      setError("Erreur lors du chargement des Regions.");
      setLoading(false);
    }
  }, []);

  return { data, loading, error };
}

// Hook pour récupérer un Region par ID
export function useRegion(id: string) {
  const [data, setData] = useState<Region | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setData(getRegionById(id));
      setLoading(false);
    } catch {
      setError("Erreur lors du chargement de l'Region.");
      setLoading(false);
    }
  }, [id]);

  return { data, loading, error };
}
