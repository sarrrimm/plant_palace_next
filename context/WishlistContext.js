"use client";
import React, { useState, useEffect, useContext, createContext } from "react";

const WishlistContext = createContext();

export const useWishlist = () => {
  return useContext(WishlistContext);
};

export const WishlistProvider = ({ children }) => {
  const [wl, setWl] = useState([]);
  useEffect(() => {
    console.log("wl = ", wl);

    const savedWl = localStorage.getItem("wl");
    if (savedWl) {
      setWl(JSON.parse(savedWl));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("wl", JSON.stringify(wl));
    console.log("wl = ", wl);
  }, [wl]);
  const addToWishlist = (item) => {
    setWl((prevWl) => {
      const updatedWishlist = [...prevWl, item];
      return updatedWishlist;
    });
  };
  const removeFromWishlist = (itemId) => {
    setWl((prevWl) => {
      const updatedWishlist = prevWl.filter((x) => x._id === itemId);
      return updatedWishlist;
    });
  };
  const clearWishlist = () => {
    setWl([]);
  };
  return (
    <WishlistContext.Provider
      value={{ wl, addToWishlist, removeFromWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
