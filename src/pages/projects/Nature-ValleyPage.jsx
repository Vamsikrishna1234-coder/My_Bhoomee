import React from "react";

// EXACT correct path for your hero image:
import Banner1 from "../../assets/images/nature-valley/nature-valleyhero.jpg";
import NatureAbout from "../../components/Nv-about";
import Nvfaqs from "../../components/Nvfaq";
import OngoingProjects from "../../components/OngoingProjects";
import ProjectGallery from "../../components/Nv-Gallery";


const NatureValleyPage = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-[75vh] flex items-center justify-center">


        {/* Hero Image */}
        <img
          src={Banner1}
          alt="Nature Valley Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        

        <div className="relative text-center px-6">
          <h1 className="text-white text-4xl lg:text-6xl font-bold drop-shadow-lg">
            Nature Valley Villa Plots
          </h1>
          
        </div>
      </section>

      

      {/* Nature Valley Full Page Content */}
      <NatureAbout />
      <Nvfaqs />
      <ProjectGallery />
      <OngoingProjects />
    </>
  );
};

export default NatureValleyPage;
