import React, { createContext, useReducer, useEffect } from "react";

// Create Context
export const FavouritesContext = createContext();

// Reducer function
const favouritesReducer = (state, action) => {
  switch (action.type) {
    case "ADD_FAVOURITE":
      // Avoid duplicates
      if (state.find(c => c.name.common === action.payload.name.common)) {
        return state;
      }
      return [...state, action.payload];

    case "REMOVE_FAVOURITE":
      return state.filter(c => c.name.common !== action.payload.name.common);

    default:
      return state;
  }
};

// Provider component
export const FavouritesProvider = ({ children }) => {
  // Load initial state from localStorage
  const initialState = JSON.parse(localStorage.getItem("favourites")) || [];

  const [favourites, dispatch] = useReducer(favouritesReducer, initialState);

  // Persist to localStorage whenever favourites change
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  return (
    <FavouritesContext.Provider value={{ favourites, dispatch }}>
      {children}
    </FavouritesContext.Provider>
  );
};

