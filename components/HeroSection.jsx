import Image from "next/image";
import herobg from "@/public/images/herobg.jpg";
export default function Hero() {
  return (
    <div className="container mx-auto sm:flex-row w-full h-[90vh] bg-[url('/images/herobg.jpg')] bg-contain bg-bottom sm:bg-right bg-no-repeat">
      <div className="flex flex-col justify-center items-center sm:items-start space-y-3 px-16 h-full lg:w-[40%] transform -translate-y-20 sm:-translate-y-0">
        <div className="w-[90%] sm:grid sm:gap-y-7">
          <h2 className="text-4xl sm:text-6xl font-bold text-gray-800">
            Flourishing Foliage
          </h2>
          <h2 className="text-md sm:text-2xl md:text-3xl text-green-700">
            Natural Elegance
          </h2>
          <p className="text-sm md:text-base">
            In the garden of life, these vibrant souls stand as a testament to
            resilience, growth, and the beauty that flourishes when we nurture
            both nature and our spirits with care.
          </p>
        </div>
        <button className="text-sm md:text-lg w-full h-9 sm:h-12 bg-opacity-90 bg-green-700 rounded-md text-white">
          Shop Now
        </button>
      </div>
      {/* <div>
        <Image
            src={herobg}
            alt="hero_img"
            className="w-[600px] sm:h-96 md:w-[500px] lg:w-[600px] absolute top-[30%] sm:right-16 sm:top-[15%] -z-10"
          />
      </div> */}
    </div>
  );
}
