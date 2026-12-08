
import React, { useState, useEffect } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const galleryImages = [
  "https://admin.bhoomathagroup.com/images/projects/g1_egy7qrw7e.jpg",
  "https://admin.bhoomathagroup.com/images/projects/g2_6fjtla51b.jpg",
  "https://admin.bhoomathagroup.com/images/projects/g3_qdrm2p53p.jpg",
  "https://admin.bhoomathagroup.com/images/projects/g4_uwsegv8cg.jpg",
  "https://admin.bhoomathagroup.com/images/projects/g5_mvoek0hni.jpg",
];

const ProjectGallery = () => {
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
    const handleKeyDown = (e) => {
      if (selectedImage === null) return;

      if (e.key === "Escape") closeImage();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "+" || e.key === "=") {
        setZoom((prev) => Math.min(prev + 0.25, 3));
      }
      if (e.key === "-") {
        setZoom((prev) => Math.max(prev - 0.25, 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow =
      selectedImage !== null ? "hidden" : "auto";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [selectedImage]);

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="max-w-[1900px] mx-auto px-4 sm:px-6">

        {/* Heading */}
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-[#053279] mt-12">
          Project Gallery
        </h2>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Main Image */}
          <button
            type="button"
            onClick={() => openImage(0)}
            className="group relative overflow-hidden rounded-lg h-[260px] sm:h-[350px] lg:h-[600px] lg:col-span-2 lg:row-span-2"
          >
            <img
              src={galleryImages[0]}
              alt="Nature Valley Project"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
          </button>

          {/* Remaining Four Images */}
          {galleryImages.slice(1).map((image, index) => (
            <button
              type="button"
              key={image}
              onClick={() => openImage(index + 1)}
              className="group relative overflow-hidden rounded-lg h-[220px] sm:h-[280px] lg:h-[282px]"
            >
              <img
                src={image}
                alt={`Nature Valley Gallery ${index + 2}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
            </button>
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center mt-7">
          <button
            type="button"
            onClick={() => openImage(0)}
            className="px-7 py-2.5 rounded-full border border-[#053279] bg-[#FBBD23] text-[#053279] font-semibold text-sm hover:bg-[#FBBD23] hover:border-[#FBBD23] transition-all duration-300"
          >
            View Gallery
          </button>
        </div>
      </div>

      {/* Fullscreen Image Viewer */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center"
          onClick={closeImage}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeImage}
            className="absolute top-4 right-4 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-[#FBBD23] text-[#053279] hover:bg-white transition"
            aria-label="Close gallery"
          >
            <X size={25} />
          </button>

          {/* Image Counter */}
          <div className="absolute top-5 left-5 text-white text-sm font-medium">
            {selectedImage + 1} / {galleryImages.length}
          </div>

          {/* Zoom Controls */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoom((prev) => Math.max(prev - 0.25, 1))}
              disabled={zoom <= 1}
              className="w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-[#FBBD23] hover:text-[#053279] disabled:opacity-40 transition"
              aria-label="Zoom out"
            >
              <ZoomOut size={21} />
            </button>

            <span className="text-white text-sm min-w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => setZoom((prev) => Math.min(prev + 0.25, 3))}
              disabled={zoom >= 3}
              className="w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-[#FBBD23] hover:text-[#053279] disabled:opacity-40 transition"
              aria-label="Zoom in"
            >
              <ZoomIn size={21} />
            </button>

            <div className="w-px h-6 bg-white/30" />

            <button
              type="button"
              onClick={() => setZoom(1)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-[#FBBD23] hover:text-[#053279] transition"
              aria-label="Reset zoom"
            >
              <RotateCcw size={19} />
            </button>
          </div>

          {/* Previous Image */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-[#FBBD23] text-[#053279] hover:bg-white transition"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Selected Image */}
          <div
            className="w-full h-full flex items-center justify-center overflow-hidden px-14 sm:px-20 py-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[selectedImage]}
              alt={`Gallery image ${selectedImage + 1}`}
              draggable="false"
              className="max-w-full max-h-full object-contain transition-transform duration-200"
              style={{
                transform: `scale(${zoom})`,
              }}
            />
          </div>

          {/* Next Image */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-[#FBBD23] text-[#053279] hover:bg-white transition"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectGallery;
