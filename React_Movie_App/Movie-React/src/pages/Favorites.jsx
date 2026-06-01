import "../css/Favorites.css";
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
    const { favorites } = useMovieContext();

    if (favorites.length > 0) {
        return (
        <div>
            <h1 className="favorites-title">Your Favorite Movies</h1>
            <p>Here are the movies you've added to your favorites list.</p>
            <div className="movies-grid">
                {favorites.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
        )
    }
    return (
        <>
            <div className="favorites-empty">
                <h1>No Favorites Yet</h1>
                <p>Start adding movies to your favorites and they will appear here.</p>
            </div>
            {/* <div className="favorites-page">
      <h1>Favorites Page</h1>
      <p>This is where your favorite movies will be displayed.</p>
    </div> */}
        </>
    )
}

export default Favorites