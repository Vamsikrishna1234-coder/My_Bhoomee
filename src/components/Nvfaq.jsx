
import React, { useState } from "react";
import {
  MapPin,
  ChevronDown,
  ChevronUp,
  Send,
  Waves,
  Flower2,
  Trees,
  Trophy,
  Building2,
  Music,
  Dumbbell,
  Gamepad2,
  Baby,
  Users,
  Volleyball,
  Activity,
} from "lucide-react";

const NatureValleyAmenities = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "Site Visit",
    message: "",
  });

  const mapUrl =
    "https://www.google.com/maps?q=The+Nature+Valley,+Pishini,+Ranastalam,+Andhra+Pradesh&output=embed";

  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=The+Nature+Valley+Pishini+Ranastalam+Andhra+Pradesh";

  const amenities = [
    { name: "Swimming Pool", icon: Waves },
    { name: "Water Slides", icon: Waves },
    { name: "Yoga & Meditation Lawn", icon: Flower2 },
    { name: "Avenue Plantation", icon: Trees },
    { name: "Badminton Court", icon: Trophy },
    { name: "Function Hall", icon: Building2 },
    { name: "Dance Floor", icon: Music },
    { name: "Gym", icon: Dumbbell },
    { name: "Video Games Room", icon: Gamepad2 },
    { name: "Kids Play Area", icon: Baby },
    { name: "Senior Citizen Gathering Area", icon: Users },
    { name: "Volleyball Court", icon: Volleyball },
    { name: "Basketball Court", icon: Trophy },
    { name: "Outdoor Gym", icon: Activity },
  ];

  const faqs = [
    {
      question: "Where is The Nature Valley located?",
      answer:
        "The Nature Valley is located at Pishini, Ranastalam, Andhra Pradesh, with connectivity to Visakhapatnam and surrounding areas.",
    },
    {
      question: "How large is The Nature Valley project?",
      answer:
        "The Nature Valley is spread across 45 acres and offers well-planned villa plots in a gated community.",
    },
    {
      question: "What amenities are available?",
      answer:
        "The project offers amenities including a swimming pool, water slides, yoga lawn, badminton court, gym, kids play area, function hall and more.",
    },
    {
      question: "Is The Nature Valley a gated community?",
      answer:
        "Yes, The Nature Valley is designed as a gated community with a secure and peaceful environment.",
    },
    {
      question: "How can I arrange a site visit?",
      answer:
        "Fill in the enquiry form with your contact details and preferred date. Our team can get in touch with you regarding your site visit.",
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9+ ]{10,15}$/.test(formData.phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    const message = `
Hello Bhoomatha Group,

New Nature Valley Enquiry

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Date of Visit: ${formData.date || "Not specified"}
Interested In: ${formData.service}
Message: ${formData.message || "No message"}

Please contact this customer.
`;

    const encodedMessage = encodeURIComponent(message);

    const whatsappNumbers = ["919441930929", "916303699357"];

    whatsappNumbers.forEach((number) => {
      window.open(
        `https://wa.me/${number}?text=${encodedMessage}`,
        "_blank"
      );
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      service: "Site Visit",
      message: "",
    });
  };

  return (
    <section className="bg-white py-8 md:py-10">
      <div className="max-w-8xl mx-auto px-4">

        {/* MAP SECTION */}
        <div className="mb-10">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-[#053279] mb-5">
            Get Directions to the Project
          </h2>

          <div className="w-full h-[260px] sm:h-[320px] md:h-[400px] overflow-hidden">
            <iframe
              src={mapUrl}
              title="The Nature Valley Project Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="text-center mt-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FBBD23] text-white !no-underline px-5 py-2 rounded-md text-sm font-semibold hover:bg-[#e8aa12] transition"
            >
              <MapPin size={16} />
              Open Location in Google Maps
            </a>
          </div>
        </div>

        {/* AMENITIES */}
        <div className="border-t border-gray-200 pt-9 mb-9">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-[#053279] mb-9">
            Project Amenities
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {amenities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-2.5 border border-gray-200 rounded-md p-3 hover:border-[#FBBD23] transition"
                >
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#FBBD23]/20 flex items-center justify-center">
                    <Icon size={17} className="text-[#053279]" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-700">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ + CONTACT FORM */}
        <div className="border-t border-gray-200 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* FAQ */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#053279] mb-4">
                Frequently Asked Questions
              </h2>

              <div className="space-y-2">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-md overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFaq(activeFaq === index ? -1 : index)
                      }
                      className={`w-full flex justify-between items-center gap-3 text-left px-3 py-3 text-sm font-semibold transition ${
                        activeFaq === index
                          ? "bg-[#FBBD23]/80 text-[#053279]"
                          : "bg-white text-gray-800 hover:bg-[#FBBD23]/90"
                      }`}
                    >
                      <span>{faq.question}</span>
                      {activeFaq === index ? (
                        <ChevronUp size={17} className="shrink-0" />
                      ) : (
                        <ChevronDown size={17} className="shrink-0" />
                      )}
                    </button>

                    {activeFaq === index && (
                      <div className="px-3 py-3 bg-white text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 shadow-sm">
              <h2 className="text-xl md:text-2xl font-bold text-[#053279] mb-1">
                Enquire Now
              </h2>

              <p className="text-xs text-gray-500 mb-4">
                Interested in The Nature Valley? Send us your enquiry.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#FBBD23]"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#FBBD23]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#FBBD23]"
                  />

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#FBBD23]"
                  />
                </div>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#FBBD23]"
                >
                  <option value="Site Visit">Site Visit</option>
                  <option value="Project Details">Project Details</option>
                  <option value="Pricing Details">Pricing Details</option>
                  <option value="Other Enquiry">Other Enquiry</option>
                </select>

                <textarea
                  name="message"
                  rows="3"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm outline-none resize-none focus:border-[#FBBD23]"
                />

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#FBBD23] text-[#053279] font-bold text-sm py-3 rounded-md hover:bg-[#e8aa12] transition"
                >
                  <Send size={16} />
                  Submit Enquiry
                </button>

              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default NatureValleyAmenities;
