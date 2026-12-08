import React from "react";


// Hero Image (make sure this file exists)
import Banner from "../../assets/images/bali housebanner.jpg";

const PurnaSaiPage = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-[90vh] flex items-center justify-center">

        {/* Background Image */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="../src/assets/videos/home animation.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/15"></div>

        {/* Text */}
        <div className="relative text-center px-6">
          <h1 className="text-white text-4xl lg:text-6xl font-bold">
            Purna Sai
          </h1>
          
        </div>
      </section>


      
    </>
  );
};

export default PurnaSaiPage;
