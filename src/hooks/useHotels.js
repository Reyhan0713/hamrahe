import { useEffect, useState } from "react";
import { getHotels } from "../services/apiHotels";

function useHotels() {
  const [hotels, setHotels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchHotels() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getHotels();
        setHotels(data);
      } catch (error) {
        console.error("Failed to fetch hotels:", error);
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchHotels();
  }, []);

  return { hotels, isLoading, error };
}

export default useHotels;