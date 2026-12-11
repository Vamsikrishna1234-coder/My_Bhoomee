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
      <section className="relative w-full h-[55vh] min-h-[300px] sm:h-[65vh] sm:min-h-[380px] md:h-[70vh] lg:h-[80vh] lg:min-h-[500px] flex items-center justify-center overflow-hidden">

      {/* Hero Image */}
      <img
        src={Banner1}
        alt="Nature Valley Banner"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Hero Text */}
      <div className="relative z-10 text-center px-4 sm:px-6 w-full">
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-lg">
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
