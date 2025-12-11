const STORAGE_KEY = "classic_pagination_state";
const CACHE_DURATION = 5 * 60 * 1000;

export function loadPaginationState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.timestamp && Date.now() - parsed.timestamp < CACHE_DURATION) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Failed to load from localStorage:", e);
  }
  return null;
}

export function savePaginationState(page, photos, totalPages) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        currentPage: page,
        photos: photos,
        totalPages: totalPages,
        timestamp: Date.now(),
      })
    );
  } catch (e) {
    console.warn("Failed to save to localStorage:", e);
  }
}
