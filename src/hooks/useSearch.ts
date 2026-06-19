import { useState, useEffect, useRef } from "react";
import { searchItems } from "../services/mockApi";
import { Item } from "../types";

interface UseSearchReturn {
  query: string;
  setQuery: (q: string) => void;
  results: Item[];
  loading: boolean;
  error: string | null;
}

export function useSearch(): UseSearchReturn {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestIdRef = useRef(0);

  useEffect(() => {
    const currentRequestId = ++requestIdRef.current;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await searchItems(query);

        if (currentRequestId === requestIdRef.current) {
          setResults(data);
        }
      } catch (err) {
        if (currentRequestId === requestIdRef.current) {
          setError("Something went wrong. Please try again.");
          setResults([]);
        }
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return { query, setQuery, results, loading, error };
}