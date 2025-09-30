import React from 'react';
import { useParams, Link } from 'react-router-dom';
import MenuItem from '../components/MenuItem';
import FallbackImage from '../components/FallbackImage';
import { restaurants } from '../data/restaurants';
import { getRestaurantFallbackImages } from '../utils/imageUtils';
import './Restaurant.css';

const Restaurant = () => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === parseInt(id));

  if (!restaurant) {
    return (
      <div className="restaurant-not-found">
        <div className="container">
          <h2>Restaurant not found</h2>
          <Link to="/" className="btn btn-primary">Return to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="restaurant">
      <div className="restaurant-header">
        <div className="container">
          <div className="restaurant-header-content">
            <div className="restaurant-info">
              <h1 className="restaurant-name">{restaurant.name}</h1>
              <p className="restaurant-cuisine">{restaurant.cuisine}</p>
              <div className="restaurant-details">
                <span className="restaurant-rating">⭐ {restaurant.rating}</span>
                <span className="delivery-time">⏱️ {restaurant.deliveryTime} min</span>
                <span className="delivery-fee">🚚 ${restaurant.deliveryFee}</span>
              </div>
              <p className="restaurant-description">{restaurant.description}</p>
            </div>
            <div className="restaurant-image">
              <FallbackImage 
                src={restaurant.image} 
                alt={restaurant.name}
                fallbackSrcs={getRestaurantFallbackImages(restaurant.cuisine)}
                placeholder='https://via.placeholder.com/400x300/cccccc/666666?text=Restaurant+Image'
              />
            </div>
          </div>
        </div>
      </div>

      <div className="menu-section">
        <div className="container">
          <h2 className="menu-title">Menu</h2>
          <div className="menu-grid">
            {restaurant.menu.map(item => (
              <MenuItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;
