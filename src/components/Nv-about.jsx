
import React from "react";

const galleryImages = [
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Luxury villa community",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Modern residential architecture",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Premium home design",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Beautiful villa exterior",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Luxury living space",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Elegant interior",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Contemporary architecture",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Residential landscape",
  },
  {
    image: "https://admin.bhoomathagroup.com/images/projects/everything_ebpwfm728.jpg",
    alt: "Premium property",
  },
];
import img1 from "../assets/images/NatureV.jpeg";

const NatureValley = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">

      <div className="mx-auto max-w-[1980px] px-5 sm:px-8 lg:px-14">

        {/* PROJECT INTRODUCTION */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1">

            <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#DBBD23]">
              Discover Bhoomatha
            </p>

            <h2 className="mb-7 text-3xl font-bold text-[#07377f] sm:text-4xl lg:text-5xl">
              The Nature Valley
            </h2>

            <div className="mb-7 h-1 w-50 rounded-full bg-[#DBBD23]" />

            <div className="space-y-5 text-base leading-8 text-gray-600 md:text-[17px]">

              <p>
                Bhoomatha’s <span className="font-semibold text-[#07377f]">
                  The Nature Valley Bay
                </span> is a premium gated community offering
                well-planned villa plots in a peaceful natural location.
              </p>

              <p>
                Spread across <strong className="text-[#07377f]">
                  45 acres
                </strong>, the project is designed to combine modern
                living with scenic surroundings. Located near
                Visakhapatnam, it provides easy connectivity while
                maintaining a calm lifestyle environment.
              </p>

              <p>
                With spacious layouts and a secure community design,
                it is ideal for families and investors.
                <strong className="text-[#07377f]">
                  {" "}Elevate your lifestyle with nature at The Nature Valley Bay.
                </strong>
              </p>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="order-2 lg:order-2">

            <div className="relative overflow-hidden rounded-2xl shadow-xl">

              <img
                src={img1}
                alt="The Nature Valley Bay"
                className="h-[300px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[400px] lg:h-[520px]"
              />

              

            </div>

          </div>

        </div>

        {/* HORIZONTAL DIVIDER */}
        <div className="my-14 h-px w-full bg-gray-200 md:my-20" />

        {/* LIFESTYLE GALLERY */}
        <div>

          {/* HEADING */}
          <div className="mb-10 text-center md:mb-14">

            <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#DBBD23]">
              Experience Better Living
            </p>

            <h2 className="text-5xl font-bold leading-tight text-[#07377f] sm:text-4xl md:text-5xl">
              Everything in place for an
              <span className="mt-2 block text-[#DBBD23]">
                enviable lifestyle
              </span>
            </h2>

            

          </div>

          {/* 9 IMAGE GRID */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">

            {galleryImages.map((item, index) => (

              <div
                key={index}
                className="group relative overflow-hidden  bg-gray-100 shadow-md"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[280px] lg:h-[330px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#07377f]/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default NatureValley;
