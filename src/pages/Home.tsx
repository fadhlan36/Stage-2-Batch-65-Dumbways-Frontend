import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMovies, addFavorite } from "../lib/api";
import MovieCard from "../components/MovieCard";

type Movie = {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
  vote_average: number;
};

export default function Home() {
  const { token } = useAuth();
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getMovies().then((data) => setMovies(data));
  }, []);

  const handleAddFavorite = async (movie: Movie) => {
    if (!token) return alert("Login dulu!");

    await addFavorite(token, {
      movieId: movie.id,
      title: movie.title,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
    });

    alert(`${movie.title} ditambahkan ke favorites!`);
  };

  return (
    <div className="min-h-screen px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Popular Movies</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onAddFavorite={() => handleAddFavorite(movie)}
          />
        ))}
      </div>
    </div>
  );
}
