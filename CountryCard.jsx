import React, { useContext } from "react";
import { FavouritesContext } from "../context/FavouritesContext";

const CountryCard = ({ country, onClick }) => {
  const { favourites, dispatch } = useContext(FavouritesContext);

  const isFavourite = favourites.some(c => c.name.common === country.name.common);

  const handleToggleFavourite = (e) => {
    e.stopPropagation(); // Prevent navigation
    if (isFavourite) {
      dispatch({ type: "REMOVE_FAVOURITE", payload: country });
    } else {
      dispatch({ type: "ADD_FAVOURITE", payload: country });
    }
  };

  return (
    <div className="country-card" onClick={onClick}>
FavouritesPage.jsx      <h3>{country.name.common}</h3>
      <button onClick={handleToggleFavourite}>
        {isFavourite ? "Remove" : "Save"}
      </button>
    </div>
  );
};

export default CountryCard;
