const ACCESS_KEY = "G2SfemGf1G_w93IAuVv8n0nyoUPoJlqVryjlqqzKVzM";
const COLLECTION_ID = "zReryGMATG4";
const API_URL = `https://api.unsplash.com/collections/${COLLECTION_ID}/photos`;

export const PHOTOS_PER_PAGE = 12;

const photosCache = new Map();
let totalPhotosCache = null;

export function isPageCached(page) {
  return photosCache.has(page);
}

export async function fetchPhotos({ page, perPage = PHOTOS_PER_PAGE }) {
  if (photosCache.has(page)) {
    console.log(`%cPage ${page} from CACHE`, "color: green;");
    return photosCache.get(page);
  }

  console.log(`%cPage ${page} from API`, "color: orange;");
  const response = await fetch(
    `${API_URL}?page=${page}&per_page=${perPage}&client_id=${ACCESS_KEY}`
  );
  
  if (!response.ok) {
    throw new Error(`Failed to fetch photos: ${response.status} ${response.statusText}`);
  }
  
  const data = await response.json();
  
  if (data.errors) {
    throw new Error(data.errors[0] || "Unknown API error");
  }

  photosCache.set(page, data);
  return data;
}

export async function fetchTotal() {
  if (totalPhotosCache !== null) {
    return totalPhotosCache;
  }

  const response = await fetch(
    `https://api.unsplash.com/collections/${COLLECTION_ID}?client_id=${ACCESS_KEY}`
  );
  
  if (!response.ok) {
    throw new Error(`Failed to fetch total: ${response.status} ${response.statusText}`);
  }
  
  const data = await response.json();
  
  if (data.errors) {
    throw new Error(data.errors[0] || "Unknown API error");
  }
  
  totalPhotosCache = data.total_photos;
  return totalPhotosCache;
}
