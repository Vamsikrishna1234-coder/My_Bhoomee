
import React from "react";
import SVNSwapnlokintro from "../../components/SVN-Swapnlokintro";
import SVNSwapnlokMasterPlan from "../../components/SVN-Swapnlokmast";
import SVNSwapnlokLocation from "../../components/Getdirect";
import SVNPhighlights from "../../components/SVN-Phighlights";
import SVNFAQ from "../../components/SVN-Faq";
import SVNGallery from "../../components/SVN-Gallery";
import OngoingProjects from "../../components/OngoingProjects";

// Import your video
import BannerVideo from "../../assets/videos/home animation.mp4";

const SVNSwapnlokPage = () => {
  return (
    <>
      {/* ================= HERO VIDEO SECTION ================= */}
      <section className="relative w-full h-[55vh] min-h-[300px] sm:h-[65vh] sm:min-h-[380px] md:h-[70vh] lg:h-[80vh] lg:min-h-[500px] overflow-hidden flex items-center justify-center">

        {/* Hero Background Video */}
        <video
          src={BannerVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 text-center px-4 sm:px-6 w-full">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
            SVN-Swapnlok
          </h1>
        </div>

      </section>

      {/* SVN-Swapnlok Full Page Content */}
      <SVNSwapnlokintro />
      <SVNSwapnlokMasterPlan />\
      <SVNSwapnlokLocation />
      <SVNPhighlights />
      <SVNFAQ />
      <SVNGallery />
      <OngoingProjects />
    </>
  );
};

export default SVNSwapnlokPage;
