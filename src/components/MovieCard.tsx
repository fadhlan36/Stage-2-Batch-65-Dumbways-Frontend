import { Button } from "../components/ui/button";

type Movie = {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
};

type Props = {
  movie: Movie;
  onAddFavorite: () => void;
};

export default function MovieCard({ movie, onAddFavorite }: Props) {
  return (
    <div className="border rounded-xl overflow-hidden">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full object-cover"
      />
      <div className="p-4 space-y-2">
        <p className="font-semibold line-clamp-1">{movie.title}</p>
        <p className="text-sm text-muted-foreground">
          ⭐ {movie.vote_average.toFixed(1)}
        </p>
        <Button className="w-full" onClick={onAddFavorite}>
          + Favorite
        </Button>
      </div>
    </div>
  );
}
