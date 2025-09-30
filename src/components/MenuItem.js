import React from 'react';
import { useCart } from '../context/CartContext';
import FallbackImage from './FallbackImage';
import { getFallbackImages } from '../utils/imageUtils';
import './MenuItem.css';

const MenuItem = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <div className="menu-item">
      <div className="menu-item-image">
        <FallbackImage 
          src={item.image} 
          alt={item.name}
          fallbackSrcs={getFallbackImages(item.name)}
          placeholder='https://via.placeholder.com/200x200/cccccc/666666?text=Food+Image'
        />
      </div>
      <div className="menu-item-info">
        <h4 className="menu-item-name">{item.name}</h4>
        <p className="menu-item-description">{item.description}</p>
        <div className="menu-item-footer">
          <span className="menu-item-price">${item.price}</span>
          <button className="btn btn-primary add-to-cart-btn" onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
