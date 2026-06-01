// "State manager " for favorite movies. --- IGNORE ---
import { createContext, useState, useContext, useEffect } from "react";

// CONTEXT 
// This context will hold the state of the user's favorite movies and provide functions to add/remove favorites. --- IGNORE ---
const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

// Provide state to any of the components that are wrapped around it. --- IGNORE ---
// The MovieProvider component will wrap around the parts of the app that need access to the favorite movies state. --- IGNORE ---
// Children is a RESERVED PROP when you write a component and children is anything that's 
// INSIDE OF THE COMPONENT THAT YOU RENDERED. --- IGNORE ---
export const MovieProvider = ({children}) => {
    // state
    const [favorites, setFavorites] = useState([]);

    // local storage
    useEffect(() => {
        const storedFavorites = localStorage.getItem("favorites")
        if (storedFavorites) setFavorites(JSON.parse(storedFavorites))
    }, [])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie]) // adding a value to an array in state, 
        // we take the previous state (prev) and spread it into a new array, 
        // then we add the new movie in that array. --- IGNORE ---
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
        // removing a movie from favorites, we take the previous state (prev),
        // and we filter out the movie that has the matching id. --- IGNORE ---
    }

    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
        // checking if a movie is in favorites,
        // we use the some method to check if any movie in the favorites array has the matching id. --- IGNORE ---
    }

    // 3 functions that we want to provide to the components that consume this context
    // addToFavorites, removeFromFavorites, and isFavorite. --- IGNORE ---
    // 1 state variable, favorites, that holds the list of favorite movies. --- IGNORE ---

    // need to provide a value to the provider, which is an object that contains
    // the state and the functions that we want to share with the components that consume this context. --- IGNORE ---

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }
    
    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}