const AboutUs = () => {
  return (
    <div className="container mx-auto px-5 xl:px-36 mt-16">
      <h1 className="text-4xl sm:text-6xl text-center mb-5 font-medium  ">
        About <span className="text-green-700">Us</span>
      </h1>
      <div className="flex flex-col xl:flex-row justify-center xl:justify-start items-center w-full gap-x-14 gap-y-10">
        <div className="min-w-[80%] w-full sm:min-w-[600px] max-w-[80%] sm:max-w-[600px] relative mx-auto">
          <video
            src="/images/Aboutus.mp4"
            className="w-full"
            autoPlay={false}
            loop={true}
            muted={true}
            type="video/mp4"
          ></video>
          <h3 className="absolute top-1/2 -translate-y-1/2 w-full font-bold text-center text-[#333] mix-blend-screen text-clip text-lg sm:text-2xl py-1 bg-white">
            Best Flower Sellers
          </h3>
        </div>
        <div className="w-full lg:w-[50%]">
          <h1 className="text-2xl sm:text-4xl font-medium mb-3 sm:mb-7">
            Why Choose Us?
          </h1>
          <p className="text-sm sm:text-base">
            There are several reasons why flowers are a great choice.
            <br />
            Asthetics:Flowers are visually appealing and can enhance the beauty
            of any space. <br />
            Environmental benefits:Flowers play an essential role in maintaining
            ecological balance.
            <br />
            Mood Enhancement :Numerous studies have shown the positive impact of
            flowers on mood and well-being. Having flowers around can boost
            feelings of happiness,reduce stress.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
