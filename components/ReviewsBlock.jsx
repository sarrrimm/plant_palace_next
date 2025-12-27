import React from "react";
import Review from "@/components/Review.jsx";

const ReviewsBlock = () => {
  return (
    <div className="w-full mt-16">
      <h1 className="text-4xl sm:text-6xl text-center mb-5 font-medium  ">
        Customer <span className="text-green-700">Reviews</span>
      </h1>
      <div className="w-full flex flex-wrap justify-center items-center gap-x-20 gap-y-10 py-10">
        <Review stars="4" />
        <Review
          author="Sarim Hassan"
          review="Abcdopjeaofjeokjf[ao eofjaeojf oeajfp jaeijfi aoej jajf aejfoj aoipjfajsiofj jaefioja woijfawjfawjfijapwemfoiaewfi mapwoijf wjwaiojj iojafdjwfm af iwam foanuf ehf ijj afpomfmqp ijfqeo f-q e kfjeq8 fh qneofeqhfqeh8fi qenofj qkmfeio ej"
          stars="5"
        />
        <Review stars="5" author="Jane Doe" />
      </div>
    </div>
  );
};

export default ReviewsBlock;
