import axios from 'axios';
import debounce from 'lodash.debounce';
import { useCallback, useState } from 'react';

export function useCitySearch() {
  const [suggestions, setSuggestions] = useState<any[]>([]);

  // 🔍 Debounced search using OpenStreetMap (Nominatim)
  const fetchCities = useCallback(
    debounce(async (query: string): Promise<void> => {
      if (!query.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await axios.get('https://nominatim.openstreetmap.org/search', {
          params: { q: query, format: 'json', addressdetails: 1, limit: 10 },
          headers: { 'User-Agent': 'expo-app' },
        });
        setSuggestions(res.data);
      } catch (err) {
        console.error('Error fetching cities:', err);
      }
    }, 400),
    []
  );

  return { suggestions, fetchCities };
}
