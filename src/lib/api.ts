import axios from "axios";

const TMDB_KEY = "0dcf9bc458f5cc9bd1fdb76791c66e0f";
const TMDB_URL = "https://api.themoviedb.org/3";
const BACKEND_URL = "http://localhost:3000";

const tmdbClient = axios.create({
    baseURL: TMDB_URL,
    params: { api_key: TMDB_KEY },
});

const backendClient = axios.create({
    baseURL: BACKEND_URL,
});

// Fetch film populer dari TMDB
export async function getMovies() {
    const res = await tmdbClient.get("/movie/popular");
    return res.data.results;
}

// Ambil favorites dari backend
export async function getFavorites(token: string) {
    const res = await backendClient.get("/favorites", {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}

// Tambah favorite ke backend
export async function addFavorite(token: string, movie: { movieId: number; title: string; poster: string }) {
    const res = await backendClient.post("/favorites", movie, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}

// Hapus favorite dari backend
export async function deleteFavorite(token: string, movieId: number) {
    const res = await backendClient.delete(`/favorites/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}