import React from 'react';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants } from '../data/restaurants';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
            Food delivery <br />
        
            </h1>
            <p className="hero-subtitle">
            Order from the city's best restaurants with home delivery
            </p>
          </div>
        </div>
      </div>

      <div className="restaurants-section">
        <div className="container">
          <h2 className="section-title">Popular restaurants</h2>
          <div className="restaurants-grid">
            {restaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
