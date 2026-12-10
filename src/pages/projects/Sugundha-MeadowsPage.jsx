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
      <section className="relative w-full h-[80vh] min-h-[400px] overflow-hidden flex items-center justify-center">

        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Heading */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold">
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