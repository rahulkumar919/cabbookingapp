import axios from 'axios';
import debounce from 'lodash.debounce';
import { useCallback, useState } from 'react';

export function useCitySearch() {
  const [suggestions, setSuggestions] = useState<any[]>([]);

  // ⚡ Fast, free Photon API (compatible with your existing code)
  const fetchCities = useCallback(
    debounce(async (query: string): Promise<void> => {
      if (!query.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await axios.get('https://photon.komoot.io/api/', {
          params: { q: query, limit: 10 },
          headers: { 'User-Agent': 'expo-app' },
        });

        // 🔄 Normalize Photon response to match Nominatim fields
        const formatted = res.data.features.map((f: any, index: number) => ({
          place_id: f.properties.osm_id || index,
          display_name: f.properties.name
            ? `${f.properties.name}, ${f.properties.country}`
            : f.properties.country || 'Unknown',
          lat: f.geometry.coordinates[1],
          lon: f.geometry.coordinates[0],
        }));

        setSuggestions(formatted);
      } catch (err) {
        console.error('Error fetching cities:', err);
      }
    }, 400),
    []
  );

  return { suggestions, fetchCities };
}
