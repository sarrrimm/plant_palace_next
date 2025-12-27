import React from "react";
import freeDel from "@/public/images/freeDel.png";
import money from "@/public/images/money.png";
import gcard from "@/public/images/gift-card.png";
import payment from "@/public/images/secure-payment.png";
import { FaStripeS, FaCcStripe, FaStripe } from "react-icons/fa6";
import Image from "next/image";
const FeaturesStrip = () => {
  return (
    <div className="w-full mt-16 py-10 px-10 bg-[#eee] flex flex-wrap justify-center items-center gap-y-6 gap-x-8">
      <div className="bg-white hover:scale-105 hover:shadow-md transition-all duration-150 flex items-center gap-x-6 pl-24 capitalize relative border-2 py-4 w-full sm:max-w-80">
        <img src={freeDel.src} alt="" className="w-14 h-14 absolute left-3" />
        <div className="text-md">
          <p>Free - Delivery</p>
          <p className="text-gray-500 ">On All Orders</p>
        </div>
      </div>
      <div className="bg-white hover:scale-105 hover:shadow-md transition-all duration-150 flex items-center gap-x-6 pl-24 capitalize relative border-2 py-4 w-full sm:max-w-80">
        <img src={money.src} alt="" className="w-14 h-14 absolute left-3" />
        <div className="text-md">
          <p>10 Days returns</p>
          <p className="text-gray-500 ">Moneyback</p>
        </div>
      </div>
      <div className="bg-white hover:scale-105 hover:shadow-md transition-all duration-150 flex items-center gap-x-6 pl-24 capitalize relative border-2 py-4 w-full sm:max-w-80">
        <img src={gcard.src} alt="" className="w-14 h-14 absolute left-3" />

        <div className="text-md">
          <p>offers & gifts</p>
          <p className="text-gray-500 ">On All Orders</p>
        </div>
      </div>
      <div className="bg-white hover:scale-105 hover:shadow-md transition-all duration-150 flex items-center gap-x-6 pl-24 capitalize relative border-2 py-4 w-full sm:max-w-80">
        <img src={payment.src} alt="" className="w-14 h-14 absolute left-3" />
        <div className="text-md">
          <p>secure payments</p>
          <p className="text-gray-500  flex items-center gap-x-1">
            protected by Stripe
            <FaStripeS />
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeaturesStrip;
