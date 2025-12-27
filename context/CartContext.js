"use client";
import React, { createContext, useState, useEffect, useContext } from "react";

// Create the CartContext
const CartContext = createContext();

// Custom hook to use CartContext
export const useCart = () => {
  return useContext(CartContext);
};

// CartProvider component that will provide the cart state to the app
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // Load cart from localStorage when the app starts
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart)); // Set cart state with saved data
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage whenever it changes
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Functions to manipulate the cart
  const addItemToCart = (item) => {
    setCart((prevCart) => {
      const prodIndex = prevCart.findIndex((x) => x._id === item._id);

      if (prodIndex !== -1) {
        // Item already exists, update quantity correctly
        const updatedCart = [...prevCart];
        updatedCart[prodIndex] = {
          ...updatedCart[prodIndex],
          quantity: updatedCart[prodIndex].quantity + 1,
        };
        return updatedCart;
      } else {
        // Item doesn't exist, add it with the specified quantity (initially 1)
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const removeItemFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== itemId));
  };
  const removeSingleItem = (itemId) => {
    setCart((prevCart) => {
      const prodIndex = prevCart.findIndex((x) => x._id === itemId);
      if (prevCart[prodIndex].quantity > 1) {
        const updatedCart = [...prevCart];
        updatedCart[prodIndex] = {
          ...updatedCart[prodIndex],
          quantity: updatedCart[prodIndex].quantity - 1,
        };
        return updatedCart;
      } else {
        return prevCart.filter((item) => item._id !== itemId);
      }
    });
  };
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addItemToCart,
        removeSingleItem,
        removeItemFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
