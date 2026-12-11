import React from "react";
import SugundhaMeadows from "../../components/Sugundha-Meadows";
import ProjectFeatures from "../../components/SugM-direct";
import SugundhaFaq from "../../components/SugM-faq";
import ProjectGallery from "../../components/SugM-Gallery";
import OngoingProjects from "../../components/OngoingProjects";
import video1 from "../../assets/videos/home animation.mp4";

const SugundhaMeadowsPage = () => {
  return (
    <>
      {/* ================= HERO VIDEO SECTION ================= */}
      <section className="relative w-full h-[55vh] min-h-[300px] sm:h-[65vh] sm:min-h-[380px] md:h-[70vh] lg:h-[80vh] lg:min-h-[500px] overflow-hidden flex items-center justify-center">

        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Heading */}
        <div className="relative z-10 text-center px-4 sm:px-6 w-full">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
            Sugundha Meadows
          </h1>
        </div>

      </section>

      {/* ================= FULL SUGUNDHA MEADOWS CONTENT ================= */}
      <SugundhaMeadows />

      {/* ================= FEATURES SECTION ================= */}
      <ProjectFeatures />

      {/* ================= FAQ SECTION ================= */}
      <SugundhaFaq />

      {/* ================= GALLERY SECTION ================= */}
      <ProjectGallery />

      {/* ================= ONGOING PROJECTS SECTION ================= */}
      <OngoingProjects />
    </>
  );
};

export default SugundhaMeadowsPage;