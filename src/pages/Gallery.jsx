import React from "react";

// Import your existing project gallery components
import SVNGallery from "../components/SVN-Gallery";
import NatureValleyGallery from "../components/Nv-Gallery";
import SugundhaMeadowsGallery from "../components/SugM-Gallery";
import CMRGoldfieldsGallery from "../components/CMR-Gallery";
import PurnasaiGallery from "../components/Purnasai-Gallery";


const GalleryPage = () => {
  return (
    <div className="w-full bg-white">

      {/* Page Heading */}
      <section className="bg-[#053279] py-16 text-center px-4">
        <p className="text-[#FBBD23] uppercase tracking-[4px] text-sm font-semibold mb-3">
          Bhoomatha Group
        </p>

        <h1 className="text-white text-3xl md:text-5xl font-bold">
          Our Project Gallery
        </h1>

        <p className="text-white/80 mt-4 max-w-2xl mx-auto">
          Explore our projects and discover the spaces we've created.
        </p>
      </section>

      
      <section className="py-12 md:py-16">
        <SVNGallery />
      </section>

      {/* Nature Valley Gallery */}
      <section className="py-12 md:py-16 bg-gray-50">
        <NatureValleyGallery />
      </section>


      {/* Sugundha Meadows Gallery */}
      <section className="py-12 md:py-16 bg-gray-50">
        <SugundhaMeadowsGallery />
      </section>

      {/* CMR Goldfields Gallery */}
      <section className="py-12 md:py-16">
        <CMRGoldfieldsGallery />
      </section>

      {/* Purna Sai Gallery */}
      <section className="py-12 md:py-16">
        <PurnasaiGallery />
      </section>

    </div>
  );
};

export default GalleryPage;