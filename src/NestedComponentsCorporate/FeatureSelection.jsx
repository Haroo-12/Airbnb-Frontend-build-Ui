import React from "react";
import { features } from "../ArraysCode/Corporate.js"
import FeatureCard from "./FeatureCard";
const FeaturesSection = () => {
  return (

    <>
    <div className="flex justify-center flex-col items-center gap-5">

        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            How it Works
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Bringing business and community members together.
          </p>
    </div>

    <div className="flex justify-center items-center flex-wrap gap-6 pt-10">

      {features.map((item) => (
        <FeatureCard
          key={item.id}
          Icon={item.Icon}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
    </>
  );
};

export default FeaturesSection;