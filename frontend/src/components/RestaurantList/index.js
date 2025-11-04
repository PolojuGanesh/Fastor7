import React, { useEffect, useState } from "react";
import { getRestaurants } from "../../api";
import "./index.css";

const RestaurantList = ({ onSelect }) => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    getRestaurants().then((data) => setRestaurants(data));
  }, []);

  return (
    <div className="restaurant-list">
      <h2>Nearby Restaurants</h2>
      <ul>
        {restaurants.map((r) => (
          <li key={r.id} onClick={() => onSelect(r)}>
            <img src={r.image} alt={r.name} />
            <p>{r.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantList;
