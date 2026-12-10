
import React from "react";
import { MapPin, ExternalLink, QrCode } from "lucide-react";
import barcodeimg from "../assets/images/cmr-gold/cmr-barcode.png"

const ProjectFeatures = () => {
  // Replace this with your actual project location
  const mapLocation = "YOUR_PROJECT_LOCATION";

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    mapLocation
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapLocation
  )}`;

  // Replace with your actual project QR code image
  const qrImage = "/images/project-qr-code.png";

  const features = [
    {
      title: "40ft Roads",
      description:
        "The 40ft Road at Bhoomatha is a well-planned, wide roadway designed for smooth and hassle-free travel within the community. With ample space for vehicles and pedestrians, it ensures easy connectivity to key areas. The road is built with high-quality materials for durability and safety, making daily commutes convenient. Lined with greenery and proper lighting, it offers a pleasant driving and walking experience. Whether for residents or visitors, the 40ft Road enhances accessibility and adds to the overall comfort of Bhoomatha. A well-structured road for a better living experience!",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/WhatsApp-Image-2025-03-13-at-5.30.29-PM_921rbozo8.jpg",
    },
    {
      title: "Solar street lighting",
      description:
        "The Solar Street Lighting at Bhoomatha ensures bright and eco-friendly illumination throughout the community. Powered by renewable solar energy, these lights provide efficient lighting while reducing electricity costs and carbon footprint. Designed for sustainability, they automatically turn on at dusk and off at dawn, ensuring safety and visibility at night. The sleek and modern design enhances the beauty of roads, pathways, and public spaces. With low maintenance and high durability, solar street lighting is a smart solution for a greener and well-lit environment. Experience a sustainable and well-illuminated Bhoomatha!",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/solar-powered-street-lights-clean-green-city-boulevard_7pu8eutzb.webp",
    },
    {
      title: "Play ground for kids",
      description:
        "The Kids’ Playground at Bhoomatha is a fun and safe space designed for children to play, explore, and enjoy. Equipped with slides, swings, seesaws, and climbing structures, it encourages outdoor activities and social interaction. The soft ground ensures safety, while the open space allows kids to run freely and have fun. Surrounded by greenery, the playground provides a refreshing environment for both kids and parents. It’s the perfect place for little ones to develop motor skills, make friends, and create happy childhood memories. A joyful and active space for endless fun at Bhoomatha!",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/Sugandha-(8)_11zon_k7tf90aut.webp",
    },
    {
      title: "Secured boundary wall",
      description:
        "The Secured Boundary Wall at Bhoomatha ensures safety, privacy, and exclusivity for all residents. Built with strong and durable materials, it provides a protective enclosure around the community, preventing unauthorized access. The well-designed wall enhances security while maintaining an aesthetic appeal that blends with the surroundings. With proper lighting and surveillance options, it offers residents peace of mind, creating a safe and secure living environment. The boundary wall not only marks the community’s limits but also adds to the overall charm and value of Bhoomatha. A perfect blend of security and elegance!",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/Amenities-(4)_adm8j8y3y.webp",
    },
    {
      title: "Drip irrigation system",
      description:
        "The Drip Irrigation System at Bhoomatha is an efficient and eco-friendly way to nurture greenery while conserving water. This system delivers water directly to plant roots in controlled amounts, reducing wastage and ensuring healthy plant growth. It helps maintain lush landscapes, gardens, and trees while minimizing water consumption. Designed for sustainability, drip irrigation supports a greener environment with less manual effort. By providing consistent moisture, it enhances plant health and promotes a refreshing atmosphere. A smart and water-efficient solution for a beautiful and sustainable Bhoomatha!",
      image:
        "https://admin.bhoomathagroup.com/images/amenitites/Amenities-(5)_11zon_5f3i2bosy.webp",
    },
  ];


  return (
    <div className="w-full bg-white">

      {/* ================= LOCATION SECTION ================= */}
      <section className="bg-[#fbfff8] py-10 md:py-14">
        <div className="max-w-[1900px] mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-[#053279] mb-8 md:mb-10">
            Get Directions to the Project
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(280px,1fr)] gap-6 lg:gap-8 items-center">

            {/* GOOGLE MAP */}
            <div className="w-full h-[280px] sm:h-[350px] lg:h-[550px] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4652.130147098613!2d83.39192607592898!3d18.62901706585152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3b9d002a8ff34f%3A0xe89f6e82dbe59866!2sSugandha%20Meadows!5e1!3m2!1sen!2sin!4v1796756555063!5m2!1sen!2sin"
                title="Project Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* QR CODE CARD */}
            <div className="w-full max-w-[380px] mx-auto bg-white rounded-2xl shadow-md border border-gray-100 px-5 py-7 sm:px-7 text-center">
              <h3 className="text-lg sm:text-xl font-bold text-[#053279] leading-7 mb-5">
                Scan the below QR to know about the project
              </h3>

              <div className="flex justify-center">
                <img
                  src={barcodeimg}
                  alt="Scan QR code to know about the project"
                  className="w-52 h-52 sm:w-60 sm:h-60 object-contain"
                />
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Scan using your mobile camera
              </p>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#053279] hover:text-[#b78300] transition"
              >
                <MapPin size={17} />
                Open Project Location
                <ExternalLink size={15} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-12 md:py-16">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* FEATURES HEADING */}
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[#b78300] font-semibold text-sm uppercase tracking-[3px] mb-2">
              Our Amenities
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#053279]">
              Features
            </h2>

            <div className="w-16 h-1 bg-[#FBBD23] mx-auto mt-4 rounded-full" />

            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 mt-5">
              Play, Explore, Enjoy and Repeat
            </h3>
          </div>

          {/* INTRO IMAGE */}
          {/* <div className="mb-12 md:mb-16 overflow-hidden rounded-xl">
            <img
              src="https://admin.bhoomathagroup.com/images/amenitites/WhatsApp-Image-2025-03-13-at-5.30.29-PM_921rbozo8.jpg"
              alt="Bhoomatha project amenities"
              className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover"
            />
          </div> */}

          {/* ALTERNATING FEATURE ROWS */}
          <div className="space-y-12 md:space-y-16">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-14 items-center ${
                  index % 2 !== 0 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >

                {/* FEATURE IMAGE */}
                <div className="w-full h-[250px] sm:h-[320px] md:h-[350px] lg:h-[590px] overflow-hidden rounded-xl">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* FEATURE CONTENT */}
                <div className="py-2">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FBBD23] text-[#053279] font-bold text-sm mb-4">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#053279] mb-4">
                    {feature.title}
                  </h3>

                  <div className="w-14 h-1 bg-[#FBBD23] rounded-full mb-5" />

                  <p className="text-sm sm:text-base text-gray-600 leading-7 text-justify">
                    {feature.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default ProjectFeatures;
