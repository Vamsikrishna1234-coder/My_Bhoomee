
import React from "react";
import { MapPin, ArrowUpRight } from "lucide-react";

const PurnaSaiFeatures = () => {
  const locationUrl =
    "https://www.google.com/maps/search/?api=1&query=Purna+Sai+Township+Bhoomatha+Group+Pekuru+Maddi+Andhra+Pradesh+531219";

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    locationUrl
  )}`;

  // ================= FEATURES DATA =================
  const features = [
    {
      title: "A VMRDA-Approved Gated Community for Secure Living",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/Gatedcommunity-_8fwuzo2mp_11zon_imcs39hsw.webp",
      description: `This is a premium gated community designed to offer a safe, legally approved, and well-planned residential environment. With VMRDA approval, the project ensures clear title deeds, legal compliance, and a risk-free investment, making it an ideal choice for homebuyers and investors seeking long-term value.

The secure gated layout, combined with 24/7 security, well-structured boundary enclosures, and modern infrastructure, provides a peaceful and private living experience. Residents can enjoy a well-connected community with wide roads, essential utilities, and premium amenities, ensuring both comfort and convenience in everyday life.

With a commitment to quality, transparency, and excellence, Purna Sai Township by Bhoomatha Group offers a future-ready, high-appreciation real estate opportunity in a strategically located, well-developed neighborhood.`,
    },
    {
      title: "Modern Electrification for a Well-Connected Living Experience",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/Amenities_kegipp2dq.webp",
      description: `Purna Sai Township by Bhoomatha Group is designed with a well-planned electrification system, ensuring a safe, efficient, and uninterrupted power supply for residents. The project features strategically placed street lighting, underground cabling, and a reliable power distribution network, enhancing both aesthetics and functionality within the community.

To provide uninterrupted access to essential services, the township includes dedicated power backup for common areas and key facilities. The entire electrification system is developed using modern technology and energy-efficient solutions, ensuring sustainability and long-term reliability.

With a focus on safety, convenience, and future-ready infrastructure, Purna Sai Township by Bhoomatha Group ensures a well-connected and hassle-free living experience, making it an ideal choice for those seeking a secure and modern residential environment.`,
    },
    {
      title: "Enhancing Community Living with Playgrounds & Parks",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/Purna_dnjd6kr42.webp",
      description: `At Bhoomatha Group, we have thoughtfully integrated lush green parks and well-designed playgrounds into our Purna Sai Township project, ensuring a vibrant and refreshing environment for all residents. These open spaces are designed to promote a healthy, active, and community-focused lifestyle, offering the perfect setting for recreation and relaxation.

Our dedicated children's play areas feature modern, safe, and engaging play equipment, providing kids with a secure space to have fun, socialize, and stay active. Additionally, we have developed landscaped parks with walking trails, seating areas, and shaded zones, allowing residents to unwind, exercise, and enjoy nature within their own community.

By implementing these parks and playgrounds, Bhoomatha Group has created a family-friendly living space at Purna Sai Township, where residents can experience a perfect blend of nature, recreation, and modern living.`,
    },
    {
      title: "A Green and Serene Environment of Avenue Plantation",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/Avenue-Plantation_m0jfey5i8_11zon_d3acxeyp6.webp",
      description: `We have meticulously implemented avenue plantation throughout Purna Sai Township, enhancing the community with lush greenery and a pollution-free environment. Every road within the township is lined with carefully selected trees and plants, creating a beautiful, shaded, and eco-friendly atmosphere for residents to enjoy.

These tree-lined avenues not only add to the aesthetic appeal of the township but also contribute to cleaner air, reduced noise pollution, and a cooler environment. The plantation helps in maintaining ecological balance, making the community a healthier and more refreshing place to live. Residents can enjoy peaceful walks, morning jogs, and outdoor activities surrounded by nature.

By integrating avenue plantation as a key feature in Purna Sai Township, Bhoomatha Group has ensured that residents experience a sustainable, green, and serene lifestyle, blending modern living with the beauty of nature.`,
    },
    {
      title: "Well-Planned Infrastructure with 40 Ft. BT Roads",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/40ft-road_8hjtn4n9c.webp",
      description: `We have developed 40 ft. wide BT roads within Purna Sai Township, ensuring smooth connectivity, durability, and convenience for residents. These well-laid roads provide hassle-free navigation, allowing for seamless vehicle movement and pedestrian-friendly pathways throughout the community.

Constructed with high-quality blacktop (BT) surfacing, these roads are designed to withstand heavy usage and various weather conditions, ensuring long-term reliability and minimal maintenance. The wide road network enhances accessibility, improves traffic flow, and contributes to the township's organized and structured layout.

By implementing 40 ft. BT roads, Bhoomatha Group has ensured that Purna Sai Township offers well-planned infrastructure, excellent connectivity, and a modern living experience, making it an ideal place for homeowners and investors.`,
    },
  ];

  // ================= WELLNESS IMAGES =================
  const wellnessImages = [
    "https://admin.bhoomathagroup.com/images/media/Purna-sai---small-image_idpx74o3m.webp",
    "https://admin.bhoomathagroup.com/images/media/Purna-sai---small-image1_oow2atquv.webp",
    "https://admin.bhoomathagroup.com/images/media/Purna-sai---small-image2_3ox2vcrvc.webp",
  ];

  return (
    <section className="w-full">

      {/* =====================================================
          LOCATION AND QR CODE SECTION
      ===================================================== */}
      <section className="w-full bg-[#f8fff4] py-12 md:py-16 px-4 md:px-8">

        <div className="max-w-[1700px] mx-auto">

          <h2 className="text-center text-3xl md:text-4xl font-bold text-[#053279] mb-10">
            Get Directions to the Project
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-8 items-center">

            {/* GOOGLE MAP */}
            <div className="w-full h-[300px] md:h-[480px] overflow-hidden">
              <iframe
                title="Purna Sai Township Location"
                src="https://maps.google.com/maps?q=Purna%20Sai%20Township%2C%20Bhoomatha%20Group%2C%20Pekuru%2C%20Maddi%2C%20Andhra%20Pradesh%20531219&t=k&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* QR CODE CARD */}
            <div className="bg-white rounded-[25px] shadow-md border border-gray-100 p-7 md:p-8 flex flex-col items-center justify-center text-center min-h-[380px]">

              <h3 className="text-[#053279] text-lg md:text-xl font-bold leading-8 mb-5">
                Scan the below QR to know about the project
              </h3>

              <a
                href={locationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={qrCodeUrl}
                  alt="Purna Sai Township Location QR Code"
                  className="w-56 h-56 object-contain"
                />
              </a>

              <p className="text-[#053279] text-sm font-medium mt-4">
                Scan to get project directions
              </p>

              <a
                href={locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#053279] hover:text-[#FBBD23] text-sm font-semibold mt-3 transition-colors"
              >
                Open Location
                <ArrowUpRight size={17} />
              </a>

            </div>
          </div>

          {/* HORIZONTAL DIVIDER */}
          <div className="w-full border-t border-gray-300 mt-16"></div>

        </div>
      </section>

      {/* =====================================================
          FEATURES SECTION
      ===================================================== */}
      <section className="w-full bg-[#f8fff4] py-10 md:py-14 px-5 md:px-10 lg:px-14">

        <div className="max-w-8xl mx-auto">

          {/* FEATURES HEADING */}
          <div className="text-center mb-12">

            <h2 className="text-3xl md:text-4xl font-bold text-[#053279] mb-2">
              Features
            </h2>

            <h3 className="text-lg md:text-xl font-bold text-black">
              Play, Explore, Enjoy and Repeat
            </h3>

          </div>

          {/* ALTERNATING FEATURE ROWS */}
          <div className="space-y-14 md:space-y-20">

            {features.map((feature, index) => (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
              >

                {/* IMAGE */}
                <div
                  className={`${
                    index % 2 !== 0 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      loading="lazy"
                      className="w-full h-[260px] md:h-[580px] object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>

                {/* CONTENT */}
                <div
                  className={`${
                    index % 2 !== 0 ? "lg:order-1" : "lg:order-2"
                  }`}
                >

                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-[3px] bg-[#FBBD23]"></span>

                    <span className="text-[#053279] uppercase tracking-[2px] text-xs font-bold">
                      Purna Sai Township
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-semibold text-[#053279] leading-snug mb-5">
                    {feature.title}
                  </h3>

                  <div className="space-y-4">
                    {feature.description.split("\n\n").map(
                      (paragraph, pIndex) => (
                        <p
                          key={pIndex}
                          className="text-gray-700 text-sm md:text-[15px] leading-7 text-justify"
                        >
                          {paragraph}
                        </p>
                      )
                    )}
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          FITNESS AND WELLNESS SECTION
      ===================================================== */}
      <section className="w-full bg-[#f8fff4] py-14 md:py-20 px-5 md:px-10 lg:px-14">

        <div className="max-w-8xl mx-auto">

          {/* WELLNESS IMAGE AND CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

            {/* LEFT IMAGE */}
            <div className="overflow-hidden rounded-xl">
              <img
                src="https://admin.bhoomathagroup.com/images/media/3d-electric-car-building_t8nnhuh1n_11zon_fyunw2wqc.webp"
                alt="Purna Sai Township fitness and wellness amenities"
                loading="lazy"
                className="w-full h-[280px] md:h-[480px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div>

              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-[3px] bg-[#FBBD23]"></span>

                <p className="text-[#053279] uppercase tracking-[2px] text-xs font-bold">
                  Premium Lifestyle
                </p>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-[#053279] mb-5 leading-snug">
                Luxury Gated Community with Fitness & Wellness Amenities
              </h3>

              <p className="text-gray-700 text-sm md:text-[15px] leading-7 text-justify">
                Purna Sai Township is a luxury gated community with top
                fitness and wellness amenities, including a gym, yoga
                zones, and jogging tracks. Enjoy a serene, pollution-free
                environment with lush green spaces and outdoor sports
                facilities.
              </p>

            </div>
          </div>

          {/* THREE IMAGES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">

            {wellnessImages.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl"
              >
                <img
                  src={image}
                  alt={`Purna Sai Township lifestyle ${index + 1}`}
                  loading="lazy"
                  className="w-full h-[250px] md:h-[300px] object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}

          </div>

        </div>
      </section>

    </section>
  );
};

export default PurnaSaiFeatures;
