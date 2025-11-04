import React from "react";
import "./index.css";

const RestaurantDetail = ({ restaurant, onBack }) => {
  return (
    <div className="restaurant-detail">
      <button onClick={onBack} className="back-btn">
        ← Back
      </button>
      <h2>{restaurant.name}</h2>
      <img src={restaurant.image} alt={restaurant.name} />
    </div>
  );
};

export default RestaurantDetail;
