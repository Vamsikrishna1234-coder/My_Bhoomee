
import React from "react";
import { CheckCircle2 } from "lucide-react";

const PurnaSaiMasterPlan = () => {
  const features = [
    "Gated community layout with VMRDA approval",
    "40 ft. BT Roads and Compound wall",
    "Electrification",
    "Parks & Play ground",
    "Avenue plantation",
    "100% Vasthu with clear title",
    "Club House/Cottages & Open drainage system",
    "Maintenance and Care taking & 24/7 Security",
  ];

  return (
    <section className="w-full bg-white py-16 md:py-20 px-5 md:px-10 lg:px-16">
      <div className="max-w-8xl mx-auto">

        {/* PROPOSED MASTER PLAN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* LEFT SIDE IMAGE */}
          <div className="relative">
            

            <img
              src="https://admin.bhoomathagroup.com/images/media/Purna-sai---MAp_n6vipecit.webp"
              alt="Purna Sai Township Master Plan"
              className="relative w-full h-[320px] md:h-[650px] object-cover shadow-xl"
            />

           
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[3px] bg-[#FBBD23]"></span>
              <p className="text-[#053279] uppercase tracking-[3px] text-sm font-semibold">
                Purna Sai Township
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#053279] mb-5">
              Proposed Master Plan
            </h2>

            <p className="text-gray-600 text-[15px] md:text-base leading-8 mb-6 text-justify">
              Our master-planned community seamlessly blends urban
              convenience with open spaces, offering a range of plot sizes
              to suit every need. Whether you seek a cozy retreat or a
              spacious home, this thoughtfully designed neighborhood
              provides the perfect setting for a modern and comfortable
              lifestyle.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="text-[#FBBD23] shrink-0 mt-1"
                  />
                  <p className="text-gray-700 text-sm md:text-[15px] leading-6">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HORIZONTAL DIVIDER */}
        <div className="flex items-center gap-4 my-16 md:my-20">
          <div className="flex-1 h-[1px] bg-gray-200"></div>
          <div className="w-3 h-3 rotate-45 bg-[#FBBD23]"></div>
          <div className="flex-1 h-[1px] bg-gray-200"></div>
        </div>

        {/* LIFESTYLE SECTION */}
        <div className="text-center mb-10">
          

          <h2 className="text-3xl md:text-4xl font-bold text-[#053279] leading-tight">
            Everything in place for an
            <br className="hidden sm:block" />
            <span className="text-[#FBBD23]">
              enviable lifestyle
            </span>
          </h2>

          <div className="w-20 h-1 bg-[#FBBD23] mx-auto mt-5"></div>
        </div>

        {/* TWO IMAGES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="overflow-hidden group">
            <img
              src="https://admin.bhoomathagroup.com/images/projects/Purna-Sai-Township-Bhoomatha-Group-Google-Maps-01-29-2025_10_36_AM-(1)_74ygyl26e_sc35qyip4.webp"
              alt="Purna Sai Township lifestyle"
              className="w-full h-[280px] md:h-[680px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="overflow-hidden group">
            <img
              src="https://admin.bhoomathagroup.com/images/projects/Route-map-(1)_7qdi0tcfu_1vzdblppj.webp"
              alt="Purna Sai Township amenities"
              className="w-full h-[280px] md:h-[680px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default PurnaSaiMasterPlan;
