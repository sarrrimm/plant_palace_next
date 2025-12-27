"use client";
import {
  FaLeaf,
  FaBars,
  FaMagnifyingGlass,
  FaCartShopping,
  FaUser,
  FaHeart,
  FaX,
} from "react-icons/fa6";
import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import Cart from "./Cart";
import { useWishlist } from "@/context/WishlistContext";
import Wishlist from "./Wishlist";
const Navbar = () => {
  const [nav_open, setNavOpen] = useState(false);
  const [cart_open, setCartOpen] = useState(false);
  const [wl_open, setwlOpen] = useState(false);
  const { cart } = useCart();
  const { wl } = useWishlist();

  return (
    <>
      <div className="w-full relative px-6 sm:px-10 lg:px-20 flex justify-between lg:items-center flex-col lg:flex-row pt-7 z-10">
        {/* Logo */}
        <div className="nav_logo flex items-center gap-x-2">
          <FaLeaf className="text-green-700 text-2xl sm:text-3xl scale-x-[-1]" />
          <p className="font-bold text-2xl sm:text-3xl">Plant Palace</p>
        </div>

        <FaBars
          className="absolute right-3 sm:right-10 top-8 sm:top-10 text-2xl lg:hidden text-gray-600 cursor-pointer"
          id="menu_open_btn"
          onClick={() => setNavOpen(true)}
        />

        <div
          className={`fixed top-0 right-0 bg-white lg:bg-transparent w-[80%] max-w-[300px] lg:max-w-none lg:w-[68%] h-screen lg:h-auto lg:relative lg:flex lg:translate-x-0 ${
            nav_open ? "translate-x-0" : "translate-x-full"
          } flex flex-col lg:flex-row items-start lg:items-center lg:justify-between gap-y-12 px-7 lg:px-0 pt-16 lg:pt-0 transition-transform duration-500 overflow-x-hidden overflow-y-hidden drop-shadow`}
        >
          {/* Close Button */}
          <FaX
            className="text-gray-600 absolute right-4 top-8 text-lg cursor-pointer lg:hidden"
            onClick={() => setNavOpen(false)}
          />

          {/* Navigation Links */}
          <ul className="flex flex-col lg:flex-row gap-x-7 gap-y-6">
            <li className="nav-item relative lg:static active-nav border-b border-gray-500 lg:border-none text-gray-700 text-md font-semibold cursor-pointer hover:text-green-700">
              Home
            </li>
            <Link href={"/products"}>
              <li className="nav-item relative lg:static border-b border-gray-500 lg:border-none text-gray-700 text-md font-semibold cursor-pointer hover:text-green-700">
                Products
              </li>
            </Link>
            <li className="nav-item relative lg:static border-b border-gray-500 lg:border-none text-gray-700 text-md font-semibold cursor-pointer hover:text-green-700">
              Gallery
            </li>
            <li className="nav-item relative lg:static border-b border-gray-500 lg:border-none text-gray-700 text-md font-semibold cursor-pointer hover:text-green-700">
              About
            </li>
            <li className="nav-item relative lg:static border-b border-gray-500 lg:border-none text-gray-700 text-md font-semibold cursor-pointer hover:text-green-700">
              Contact
            </li>
            <li className="nav-item relative lg:static border-b border-gray-500 lg:border-none text-gray-700 text-md font-semibold cursor-pointer hover:text-green-700">
              Feedback
            </li>
          </ul>

          {/* Navigation Icons */}
          <div className="nav-icons flex gap-x-4 relative h-10 items-center">
            <FaMagnifyingGlass className="text-lg cursor-pointer hover:text-green-700" />
            <FaCartShopping
              className="text-lg cursor-pointer hover:text-green-700"
              onClick={() => {
                setCartOpen(!cart_open);
              }}
            ></FaCartShopping>
            <div className="absolute h-4 w-4 bg-green-700 rounded-full flex items-center justify-center text-[10px] top-1 left-11 text-white cursor-pointer">
              {cart.length || 0}
            </div>
            {/* {cart.length} */}
            <FaUser className="text-lg cursor-pointer hover:text-green-700" />
            <FaHeart
              className="text-lg cursor-pointer hover:text-green-700"
              onClick={() => {
                setwlOpen(!wl_open);
              }}
            />
          </div>
        </div>
      </div>
      <div
        className={` ${
          wl_open ? "translate-x-0" : "translate-x-full"
        } fixed top-0 right-0 w-[80%] max-w-[400px] h-screen bg-white shadow-lg p-6 z-20 overflow-y-auto transition-all duration-300`}
      >
        <Wishlist />
        <FaX
          className="absolute top-8 right-6 cursor-pointer"
          onClick={() => {
            setwlOpen(false);
          }}
        />
      </div>
      <div
        className={` ${
          cart_open ? "translate-x-0" : "translate-x-full"
        } fixed top-0 right-0 w-[80%] max-w-[400px] h-screen bg-white shadow-lg p-6 z-20 overflow-y-auto transition-all duration-300`}
      >
        <Cart />
        <FaX
          className="absolute top-8 right-6 cursor-pointer"
          onClick={() => {
            setCartOpen(false);
          }}
        />
      </div>
    </>
  );
};

export default Navbar;
