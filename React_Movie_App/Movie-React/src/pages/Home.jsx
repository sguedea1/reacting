import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
  // State: State is a built-in React object that allows you to store and manage data that can change over time. --- IGNORE ---
  //  It is used to keep track of information that can affect the rendering of the component. --- IGNORE ---
  //   In this case, searchQuery is a state variable that holds the current value of the search input. --- IGNORE ---
  // setSearchQuery is a function that allows you to update the value of searchQuery. --- IGNORE ---
  // useState is a React hook that allows you to add state to functional components. --- IGNORE ---
  // When the user types in the search input, the onChange event handler updates the searchQuery state
  //  with the new value. --- IGNORE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
        console.log("Popular movies loaded: ", popularMovies);
      } catch (error) {
        console.error("Error fetching popular movies: ", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  const handleSearch =  async (e) => {
    e.preventDefault();

    if (!searchQuery.trim()) return
    if (loading) return
    setLoading(true);
    try {
        const searchResults = await searchMovies(searchQuery);
        setMovies(searchResults);
        console.log("Search results: ", searchResults);
        setError(null);
    } catch (error) {
        console.error("Failed to search movies ", error);
        setError(error);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error">Error loading movies: {error.message}</div>}

      {loading ? (
        <div className="loading">Loading popular movies...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
