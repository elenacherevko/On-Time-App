import React from 'react';
import { Link } from 'react-router-dom';
import FallbackImage from './FallbackImage';
import { getRestaurantFallbackImages } from '../utils/imageUtils';
import './RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => (
  <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card">
    <div className="restaurant-image">
      <FallbackImage 
        src={restaurant.image} 
        alt={restaurant.name}
        fallbackSrcs={getRestaurantFallbackImages(restaurant.cuisine)}
        placeholder='https://via.placeholder.com/400x300/cccccc/666666?text=Restaurant+Image'
      />
      <div className="restaurant-rating">⭐ {restaurant.rating}</div>
    </div>
    <div className="restaurant-info">
      <h3 className="restaurant-name">{restaurant.name}</h3>
      <p className="restaurant-cuisine">{restaurant.cuisine}</p>
      <div className="restaurant-details">
        <span className="delivery-time">⏱️ {restaurant.deliveryTime} min</span>
        <span className="delivery-fee">🚚 ${restaurant.deliveryFee}</span>
      </div>
      <p className="restaurant-description">{restaurant.description}</p>
    </div>
  </Link>
);

export default RestaurantCard;
