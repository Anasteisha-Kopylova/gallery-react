import { useState, useCallback, useRef } from "react";
import { fetchPhotos } from "../api/unsplash";

export function useInfiniteScroll() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasNextPage, setHasNextPage] = useState(true);
  const nextPageRef = useRef(1);
  const isLoadingRef = useRef(false);

  const loadNextPage = useCallback(async () => {
    if (isLoadingRef.current || !hasNextPage) return;
    
    isLoadingRef.current = true;
    setIsLoading(true);
    setError(null);

    try {
      const currentPage = nextPageRef.current;
      const data = await fetchPhotos({ page: currentPage });

      if (data.length === 0) {
        setHasNextPage(false);
      } else {
        setPhotos((prevPhotos) => [...prevPhotos, ...data]);
        nextPageRef.current = currentPage + 1;
      }
    } catch (e) {
      setError(e.message);
    } finally {
      isLoadingRef.current = false;
      setIsLoading(false);
    }
  }, [hasNextPage]);

  return { photos, isLoading, error, hasNextPage, loadNextPage };
}
