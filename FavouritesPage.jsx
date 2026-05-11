import React, { useContext } from "react";
import { FavouritesContext } from "../context/FavouritesContext";
import CountryCard from "../components/CountryCard";

const FavouritesPage = () => {
  const { favourites } = useContext(FavouritesContext);

  if (favourites.length === 0) {
    return <p>No favourites saved yet.</p>;
  }

  return (
    <div>
      <h2>Your Favourites</h2>
      <div className="favourites-grid">
        {favourites.map((country) => (
          <CountryCard key={country.name.common} country={country} />
        ))}
      </div>
    </div>
  );
};

export default FavouritesPage;
