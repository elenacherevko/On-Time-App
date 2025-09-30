import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('foodDeliveryCart');
    return savedCart ? JSON.parse(savedCart) : { items: [], total: 0 };
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
    return { items: [], total: 0 };
  }
};

const saveCartToStorage = (cartState) => {
  try {
    localStorage.setItem('foodDeliveryCart', JSON.stringify(cartState));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

const cartReducer = (state, action) => {
  let newState;
  
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      newState = {
        ...state,
        items: existingItem 
          ? state.items.map(item => 
              item.id === action.payload.id 
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          : [...state.items, { ...action.payload, quantity: 1 }],
        total: state.total + action.payload.price
      };
      break;
    }

    case 'REMOVE_FROM_CART': {
      const itemToRemove = state.items.find(item => item.id === action.payload);
      if (!itemToRemove) return state;
      
      newState = itemToRemove.quantity > 1
        ? {
            ...state,
            items: state.items.map(item =>
              item.id === action.payload
                ? { ...item, quantity: item.quantity - 1 }
                : item
            ),
            total: state.total - itemToRemove.price
          }
        : {
            ...state,
            items: state.items.filter(item => item.id !== action.payload),
            total: state.total - itemToRemove.price * itemToRemove.quantity
          };
      break;
    }

    case 'CLEAR_CART':
      newState = { items: [], total: 0 };
      break;

    case 'LOAD_CART':
      newState = action.payload;
      break;

    default:
      return state;
  }

  saveCartToStorage(newState);
  return newState;
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, loadCartFromStorage());

  useEffect(() => {
    const savedCart = loadCartFromStorage();
    dispatch({ type: 'LOAD_CART', payload: savedCart });
  }, []);

  const value = {
    items: state.items,
    total: state.total,
    addToCart: (item) => dispatch({ type: 'ADD_TO_CART', payload: item }),
    removeFromCart: (itemId) => dispatch({ type: 'REMOVE_FROM_CART', payload: itemId }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    getCartItemCount: () => state.items.reduce((total, item) => total + item.quantity, 0)
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
