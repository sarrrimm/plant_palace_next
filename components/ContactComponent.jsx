import React from "react";
import illustration from "@/public/images/contact-img.png";

const ContactComponent = () => {
  return (
    <div className="mt-16">
      <h1 className="text-4xl sm:text-6xl text-center mb-5 font-medium  ">
        Contact <span className="text-green-700">Us</span>
      </h1>
      <div className="flex flex-col lg:flex-row justify-between items-center w-full container mx-auto px-2">
        <div className="mx-auto w-full max-w-[500px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] py-8 ">
          <form className="flex flex-col gap-4 p-4 justify-center h-full border">
            <h1 className="text-xl font-medium">Send a Message!</h1>
            <input
              className="p-2 border rounded-lg border-gray-400"
              type="text"
              placeholder="Name"
            />
            <input
              className="p-2 border rounded-lg border-gray-400"
              type="email"
              placeholder="Email"
            />
            <textarea
              className="p-2 border rounded-lg border-gray-400 resize-none"
              placeholder="Message"
              rows={5}
            ></textarea>
            <button className="bg-green-700 rounded-lg text-white p-2">
              Send
            </button>
          </form>
        </div>
        <img
          src={illustration.src}
          alt=""
          className="mx-auto w-full max-w-[400px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[500px] h-full bg-red-100 "
        />
      </div>
    </div>
  );
};

export default ContactComponent;
