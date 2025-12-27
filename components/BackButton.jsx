"use client";

import { usePathname, useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa6";

const GoBackButton = () => {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/") {
    return null;
  }

  return (
    <div
      className="absolute mt-7  left-20 flex justify-center items-center gap-x-2 h-10 px-4 rounded bg-green-700 text-white cursor-pointer hover:bg-green-600 hover:bg-opacity-95 transition-all duration-200"
      onClick={() => {
        router.back();
      }}
    >
      <FaArrowLeft />
      <span>Go back</span>
    </div>
  );
};

export default GoBackButton;
