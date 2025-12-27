import Image from "next/image";
import summer from "@/public/images/summer.avif";
const Banner = () => {
  return (
    <>
      <div className="w-full h-[40vh] sm:h-[90vh] bg-[url('/images/summer.avif')] bg-contain bg-no-repeat bg-center"></div>
    </>
  );
};

export default Banner;
