import { useState, useCallback, useEffect, useRef } from "react";
import { fetchPhotos, fetchTotal, PHOTOS_PER_PAGE, isPageCached } from "../api/unsplash";
import { loadPaginationState, savePaginationState } from "../utils/paginationStorage";

export function usePaginatedPhotos() {
  const savedStateRef = useRef(null);
  if (savedStateRef.current === null) {
    savedStateRef.current = loadPaginationState();
  }
  const savedState = savedStateRef.current;

  const [photos, setPhotos] = useState(savedState?.photos || []);
  const [currentPage, setCurrentPage] = useState(savedState?.currentPage || 1);
  const [totalPages, setTotalPages] = useState(savedState?.totalPages || 0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPage = useCallback(async (page) => {
    setError(null);
    
    const pageInCache = isPageCached(page);
    
    if (!pageInCache) {
    setIsLoading(true);
      setPhotos([]);
    }
    
    try {
      const data = await fetchPhotos({ page });
      setPhotos(data);
      setCurrentPage(page); 
      savePaginationState(page, data, totalPages);
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  }, [totalPages]);

  useEffect(() => {
    if (savedState) {
      return;
    }

    setIsLoading(true);
    async function init() {
      try {
        const total = await fetchTotal();
        const calculatedTotalPages = Math.ceil(total / PHOTOS_PER_PAGE);
        setTotalPages(calculatedTotalPages);
        const data = await fetchPhotos({ page: 1 });
        setPhotos(data);
        setCurrentPage(1);
        savePaginationState(1, data, calculatedTotalPages);
      } catch (e) {
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }

    init();
  }, []);

  return {
    photos,
    currentPage,
    totalPages,
    isLoading,
    error,
    loadPage,
  };
}
