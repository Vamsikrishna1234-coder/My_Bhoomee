
import React from "react";
import img1 from "../../assets/images/purnasai/Purnasai-intro.webp"

import PurnaSaiMasterPlan from "../../components/Purnasai-MP";
import PurnaSaiFeatures from "../../components/Purnasai-features";
import PurnaSaiFaq from "../../components/Purnasai-faq";
import PurnaSaiGallery from "../../components/Purnasai-Gallery";
import OngoingProjects from "../../components/OngoingProjects";

const PurnaSaiPage = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="../src/assets/videos/bhoomatha vc.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Hero Text */}
        <div className="relative text-center px-6">
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold">
            Purna Sai Township
          </h1>
        </div>
      </section>

      {/* ================= ABOUT PURNA SAI ================= */}
      <section className="w-full bg-white py-16 md:py-20 px-5 md:px-10 lg:px-16">
        <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* LEFT SIDE - DESCRIPTION */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[3px] bg-[#FBBD23]"></span>
              <p className="text-[#053279] uppercase tracking-[3px] text-sm font-semibold">
                Welcome to Bhoomatha
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#053279] mb-6">
              Purna Sai Township
            </h2>

            <div className="space-y-5 text-gray-600 text-[15px] md:text-base leading-8 text-justify">
              <p>
                Purna Sai Township by Bhoomatha group is a thoughtfully
                designed residential community that offers a peaceful and
                enriching living experience. Surrounded by lush greenery
                and open spaces, it seamlessly blends the beauty of nature
                with modern amenities, creating a perfect balance for a
                comfortable lifestyle.
              </p>

              <p>
                Strategically located near Visakhapatnam City, the township
                provides excellent connectivity to major business
                districts, IT hubs, educational institutions, healthcare
                centers, and shopping destinations. Its proximity to
                renowned spiritual landmarks adds to the charm, making it
                an ideal place for those seeking a harmonious living
                environment.
              </p>

              <p>
                With well-planned infrastructure, premium facilities, and
                a focus on sustainability, Purna Sai Township is designed
                to meet the evolving needs of modern families. Residents
                can enjoy a range of amenities, including landscaped
                gardens, recreational areas, and secure gated community
                features, ensuring a high standard of living. Whether
                you're looking for convenience, connectivity, or a serene
                retreat, Purna Sai Township offers an exceptional lifestyle
                in a prime location.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE - PROJECT IMAGE */}
          <div className="relative">
            
            <img
              src={img1}
              alt="Purna Sai Township by Bhoomatha Group"
              className="relative w-full h-[350px] md:h-[680px] object-cover rounded-sm shadow-xl"
            />

            
          </div>

        </div>
      </section>
      <PurnaSaiMasterPlan />
      <PurnaSaiFeatures />
      <PurnaSaiFaq />
      <PurnaSaiGallery />
      <OngoingProjects />
      
    </>

      
  );
};

export default PurnaSaiPage;
