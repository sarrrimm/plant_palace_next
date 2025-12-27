"use client";
import ProductStrip from "@/components/ProductStrip";
import { FaEye, FaHeart } from "react-icons/fa6";
import React, { useEffect, useState } from "react";
import plant1 from "@/public/images/Aeonium-arboreum.webp";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext.js";
import { useWishlist } from "@/context/WishlistContext";

const Products = () => {
  const { addItemToCart } = useCart();
  const { addToWishlist, wl, removeFromWishlist } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("/api/products");
      const data = await response.json();
      setLoading(false);
      setProducts(data.products);
    };
    fetchProducts();
  }, []);
  const handleAddToCart = (product) => {
    addItemToCart(product);
  };
  const handleFav = (item) => {
    const abc = wl.find((x) => x._id === item._id);
    console.log(abc);
    if (abc) {
      return removeFromWishlist(item._id);
    } else {
      return addToWishlist(item);
    }
  };

  return (
    <div className="container mx-auto flex flex-col w-full items-center justify-center py-10">
      <div className="flex justify-between items-center flex-col sm:flex-row">
        <h1 className="text-2xl sm:text-4xl ">
          All <span className="text-green-700">Products</span>
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-10">
        {!loading ? (
          products.length > 0 ? (
            products.map((product) => {
              return (
                <div
                  key={product._id}
                  className="h-96 w-72 bg-white rounded-lg border flex flex-col items-center justify-start relative"
                >
                  <img
                    src={"" || plant1.src}
                    alt={product.name}
                    className="h-64 mt-2  hover:scale-105 transition-all duration-200 bg-green-200"
                  />
                  <div className="w-full max-h-96 flex flex-col justify-start items-center relative text-center">
                    {/* <ProductStrip /> */}
                    <h1 className="text-2xl font-semibold">{product.name}</h1>
                    <p className="text-green-700 text-xl font-semibold">
                      ${product.price}
                    </p>
                  </div>

                  <div className="absolute bottom-0 bg-green-700 w-full h-12 text-white flex justify-center items-center">
                    <Link
                      href={`/products/${product._id}`}
                      className="w-[25%] flex items-center justify-center text-lg h-full border-r hover:text-2xl"
                    >
                      <FaEye className=" transition-all duration-150 cursor-pointer" />
                    </Link>
                    <div
                      className="w-[50%] flex items-center justify-center text-lg hover:scale-105 transition-all duration-150 cursor-pointer"
                      onClick={() => {
                        handleAddToCart(product);
                      }}
                    >
                      Add to cart
                    </div>
                    <div className="w-[25%] flex items-center justify-center text-lg h-full border-l hover:text-2xl">
                      <FaHeart
                        className="transition-all duration-150 cursor-pointer"
                        onClick={() => handleFav(product)}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <h1>No products found</h1>
          )
        ) : (
          <div className="w-[100vw] mx-auto text-center mt-20 text-2xl">
            Loading ...
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
