
import React from "react";
import { CheckCircle2 } from "lucide-react";
import img1 from "../assets/images/sugundha/sugundha-img1.webp";
import img2 from "../assets/images/sugundha/sugundha-img2.webp";
import img3 from "../assets/images/sugundha/sugundha-img3.webp";

const SugundhaMeadows = () => {
  const highlights = [
    "Clubhouse, Swimming Pool & Gym",
    "Playgrounds & Parks for Children",
    "All-round Compound Wall with 24 Hrs Security",
    "Avenue Plantation for All B.T. Roads",
  ];

  return (
    <section className="w-full bg-white py-10 md:py-16">
      <div className="max-w-15xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PROJECT DESCRIPTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#053279] mb-5">
              Sugandha Meadows
              <span className="block w-16 h-1 bg-[#FBBD23] mt-3 rounded-full"></span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mb-6 text-justify">
              This project offers residential plots designed to meet modern
              living standards. The location is strategically chosen to provide
              residents with easy access to essential amenities and
              transportation networks.
            </p>

            {/* PROJECT HIGHLIGHTS */}
            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 shrink-0 flex items-center justify-center rounded-full bg-[#FBBD23]/20 mt-0.5">
                    <CheckCircle2
                      size={16}
                      className="text-[#053279]"
                    />
                  </div>

                  <p className="text-gray-700 text-sm sm:text-base font-medium leading-6">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[260px] sm:h-[350px] md:h-[620px] overflow-hidden rounded-lg">
            <img
              src={img1}
              alt="Sugandha Meadows Residential Project"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* HORIZONTAL DIVIDER */}
        <div className="w-full h-px bg-gray-200 my-12 md:my-16"></div>

        {/* LIFESTYLE SECTION */}
        <div>
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-[#053279] mb-8 md:mb-10">
            Everything in place for an enviable lifestyle
            <span className="block w-20 h-1 bg-[#FBBD23] mx-auto mt-4 rounded-full"></span>
          </h2>

          {/* TWO IMAGES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">

            <div className="w-full h-[250px] sm:h-[350px] md:h-[640px] overflow-hidden rounded-lg">
              <img
                src={img2}
                alt="Sugandha Meadows Lifestyle"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="w-full h-[250px] sm:h-[350px] md:h-[420px] overflow-hidden rounded-lg">
              <img
                src={img3}
                alt="Sugandha Meadows Lifestyle Amenities"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default SugundhaMeadows;
