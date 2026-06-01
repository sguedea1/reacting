const API_KEY = "e1cf5fd625f33f347a37136318dd1d98";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    // MAKE API CALL TO TMDB TO GET POPULAR MOVIES
    // USE THE API KEY AND BASE URL TO CONSTRUCT THE REQUEST URL
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    // PARSE THE RESPONSE AS JSON
    // RETURN THE RESULTS ARRAY FROM THE RESPONSE
    const data = await response.json();
    return data.results;
};

export const searchMovies = async (query) => {
    // MAKE API CALL TO TMDB TO SEARCH FOR MOVIES BASED ON THE QUERY
    // USE THE API KEY AND BASE URL TO CONSTRUCT THE REQUEST URL
    // ENCODE THE QUERY PARAMETER TO ENSURE IT IS SAFE FOR USE IN A URL
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    // PARSE THE RESPONSE AS JSON
    // RETURN THE RESULTS ARRAY FROM THE RESPONSE
    const data = await response.json();
    return data.results;
}