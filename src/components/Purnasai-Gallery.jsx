
import React, { useState, useEffect } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";

const galleryImages = [
  "https://admin.bhoomathagroup.com/images/projects/Purna-Sai-Gallery-imsge_11zon_q68zd6oam.webp",
  "https://admin.bhoomathagroup.com/images/projects/Gallery_enjpl0aoq.webp",
  "https://admin.bhoomathagroup.com/images/projects/40ft-road_hxgbmrd3c.webp",
  "https://admin.bhoomathagroup.com/images/projects/Gallery-(1)_gsv3p8u3y.webp",
  "https://admin.bhoomathagroup.com/images/projects/Gallery-(2)_nmc051qfa.webp",
];

const PurnaSaiGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [zoom, setZoom] = useState(1);

  const openImage = (index) => {
    setSelectedImage(index);
    setZoom(1);
  };

  const closeImage = () => {
    setSelectedImage(null);
    setZoom(1);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % galleryImages.length);
    setZoom(1);
  };

  const prevImage = () => {
    setSelectedImage(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
    setZoom(1);
  };

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeImage();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "+" || e.key === "=") {
        setZoom((prev) => Math.min(prev + 0.2, 3));
      }
      if (e.key === "-") {
        setZoom((prev) => Math.max(prev - 0.2, 1));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [selectedImage]);

  return (
    <section className="w-full bg-white py-14 md:py-20 px-5 md:px-10 lg:px-16">

      <div className="max-w-8xl mx-auto">

        {/* GALLERY HEADING */}
        <div className="text-center mb-10">
          

          <h2 className="text-3xl md:text-4xl font-bold text-[#053279]">
            Purna Sai Township Gallery
          </h2>
        </div>

        {/* GALLERY IMAGES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {galleryImages.map((image, index) => (
            <div
              key={index}
              onClick={() => openImage(index)}
              className={`relative group overflow-hidden cursor-pointer rounded-md ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <img
                src={image}
                alt={`Purna Sai Township Gallery ${index + 1}`}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  index === 0
                    ? "h-[260px] md:h-[430px]"
                    : "h-[260px] md:h-[430px]"
                }`}
              />

              {/* HOVER OVERLAY */}
              <div className="absolute inset-0 bg-[#053279]/0 group-hover:bg-[#053279]/35 transition-all duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#FBBD23] text-[#053279] flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                  <ZoomIn size={24} />
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>

      {/* ================= FULL SCREEN LIGHTBOX ================= */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center">

          {/* CLOSE BUTTON */}
          <button
            onClick={closeImage}
            className="absolute top-5 right-5 z-50 w-11 h-11 rounded-full bg-[#FBBD23] text-[#053279] flex items-center justify-center hover:bg-white transition"
            aria-label="Close gallery"
          >
            <X size={26} />
          </button>

          {/* IMAGE COUNTER */}
          <div className="absolute top-7 left-6 text-white text-sm font-semibold">
            {selectedImage + 1} / {galleryImages.length}
          </div>

          {/* PREVIOUS BUTTON */}
          <button
            onClick={prevImage}
            className="absolute left-3 md:left-8 z-40 w-11 h-11 md:w-14 md:h-14 rounded-full bg-[#FBBD23] text-[#053279] flex items-center justify-center hover:bg-white transition"
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>

          {/* MAIN IMAGE */}
          <div className="w-full h-full flex items-center justify-center overflow-auto px-16 md:px-24 py-24">
            <img
              src={galleryImages[selectedImage]}
              alt={`Purna Sai Township Gallery ${selectedImage + 1}`}
              draggable="false"
              style={{
                transform: `scale(${zoom})`,
                transition: "transform 0.3s ease",
              }}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          {/* NEXT BUTTON */}
          <button
            onClick={nextImage}
            className="absolute right-3 md:right-8 z-40 w-11 h-11 md:w-14 md:h-14 rounded-full bg-[#FBBD23] text-[#053279] flex items-center justify-center hover:bg-white transition"
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>

          {/* ZOOM CONTROLS */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-[#053279] px-5 py-3 rounded-full shadow-xl">

            <button
              onClick={() => setZoom((prev) => Math.max(prev - 0.2, 1))}
              className="text-white hover:text-[#FBBD23] transition"
              aria-label="Zoom out"
            >
              <ZoomOut size={23} />
            </button>

            <span className="text-white text-sm min-w-[48px] text-center">
              {Math.round(zoom * 100)}%
            </span>

            <button
              onClick={() => setZoom((prev) => Math.min(prev + 0.2, 3))}
              className="text-white hover:text-[#FBBD23] transition"
              aria-label="Zoom in"
            >
              <ZoomIn size={23} />
            </button>

            <div className="w-px h-6 bg-white/30"></div>

            <button
              onClick={() => setZoom(1)}
              className="text-white hover:text-[#FBBD23] transition"
              aria-label="Reset zoom"
            >
              <RotateCcw size={20} />
            </button>

          </div>

        </div>
      )}

    </section>
  );
};

export default PurnaSaiGallery;
