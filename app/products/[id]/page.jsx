"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { FaHeart, FaCartShopping, FaArrowLeft } from "react-icons/fa6";

import plant1 from "@/public/images/Aeonium-arboreum.webp";
import Image from "next/image";
import { useRouter } from "next/navigation";
const ProductDetailPage = () => {
  const router = useRouter();
  const { id } = useParams(); // Get the dynamic route variable
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${id}`);
        const data = await response.json();
        setProduct(data.product);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  if (loading) {
    return <div className="w-full text-center py-20 text-2xl">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="w-full text-center py-20 text-xl text-red-500">
        Product not found
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 pt-24 flex flex-col lg:flex-row gap-8">
      {/* Left Column: Image */}
      <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
        <img
          src={product.image || plant1.src}
          alt={product.name}
          className="rounded-lg shadow-lg max-w-96 w-full h-auto hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Right Column: Product Details */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between">
        <div className="px-2">
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-green-600 text-2xl font-semibold mb-6">
            ${product.price}
          </p>
          <p className="text-gray-700 text-base leading-6 mb-6">
            {product.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          {/* Add to Cart Button */}
          <button className="flex-1 bg-green-700 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-green-800 transition-colors">
            <FaCartShopping className="inline-block mr-2" />
            Add to Cart
          </button>

          {/* Add to Wishlist Button */}
          <button className="flex-1 bg-red-500 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-red-600 transition-colors">
            <FaHeart className="inline-block mr-2" />
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
