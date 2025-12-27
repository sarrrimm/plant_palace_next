import React from "react";
import { FaEye, FaHeart } from "react-icons/fa6";
const ProductStrip = () => {
  return (
    <div className="absolute top-0 left-0 hover:-top-10 bg-green-700  w-full h-12 text-white flex justify-center items-center">
      <div className="w-[25%] flex items-center justify-center">
        <FaEye />
      </div>
      <div className="w-[50%] flex items-center justify-center text-xl">
        Add to cart
      </div>
      <div className="w-[25%] flex items-center justify-center">
        <FaHeart />
      </div>
    </div>
  );
};

export default ProductStrip;
