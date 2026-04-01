import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getFavorites, deleteFavorite } from "../lib/api";
import { Button } from "../components/ui/button";

type Favorite = {
  id: number;
  movieId: number;
  title: string;
  poster: string;
};

export default function Favorites() {
  const { token } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    if (token) getFavorites(token).then((data) => setFavorites(data));
  }, [token]);

  const handleDelete = async (movieId: number) => {
    await deleteFavorite(token!, movieId);
    setFavorites(favorites.filter((f) => f.movieId !== movieId));
  };

  return (
    <div className="min-h-screen px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">My Favorites</h1>

      {favorites.length === 0 ? (
        <p className="text-muted-foreground">Belum ada favorites.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favorites.map((fav) => (
            <div key={fav.id} className="border rounded-xl overflow-hidden">
              <img
                src={fav.poster}
                alt={fav.title}
                className="w-full object-cover"
              />
              <div className="p-4 space-y-2">
                <p className="font-semibold">{fav.title}</p>
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => handleDelete(fav.movieId)}
                >
                  Hapus
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
