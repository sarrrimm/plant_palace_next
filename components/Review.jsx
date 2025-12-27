"use client";
import { React, useState, useEffect } from "react";
import { FaStar, FaRegUser, FaQuoteRight } from "react-icons/fa6";

const Review = ({ author, review, stars }) => {
  const [starComponents, setStarComponents] = useState([]);

  useEffect(() => {
    const starsArray = [];
    for (let i = 0; i < stars; i++) {
      starsArray.push(<FaStar key={i} />);
    }
    setStarComponents(starsArray);
  }, [stars]);

  return (
    <div className="w-full min-w-96 max-w-[400px] h-96 bg-white rounded-lg shadow-md p-6 border relative">
      <div className="stars flex max-w-60 text-yellow-400 text-2xl">
        {starComponents}
      </div>
      <p className="text-lg text-gray-400 mt-4 ">
        {review ||
          "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit reiciendis necessitatibus earum veniam temporibus eaque qui obcaecati, natus autem accusantium harum nisi exercitationem minima nam dolorem ipsa atque doloremque error?"}
      </p>
      <div className="absolute bottom-10 flex justify-between items-center w-[85%]">
        <div className="flex justify-start items-center mt-6">
          <FaRegUser className="mr-4 text-4xl" />
          <div>
            <p className="text-2xl">{author || "John Doe"}</p>
            <p className="text-gray-400 text-lg">Happy Customer</p>
          </div>
        </div>
        <FaQuoteRight className="text-gray-400 text-opacity-40 text-7xl" />
      </div>
    </div>
  );
};

export default Review;
