
import React, { useState } from "react";
import { ChevronDown, ChevronUp, Send } from "lucide-react";

// Add your YouTube link here when you have it
const youtubeLink = "https://www.youtube.com/embed/83S_vRJBQrM";

const VideoFAQContact = () => {
  const [activeFaq, setActiveFaq] = useState(-1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "",
  });

  const faqs = [
    {
      question: "What are the key highlights of the project?",
      answer:
        "The project offers thoughtfully planned spaces, quality infrastructure, modern amenities and convenient connectivity.",
    },
    {
      question: "What types of properties are available?",
      answer:
        "Please contact our team to know about the available property options, plot sizes and current availability.",
    },
    {
      question: "What documents should I check before buying a property?",
      answer:
        "You can enquire with our sales team for information about the project approvals, title documents and other relevant property records.",
    },
    {
      question: "What is the price range of the properties?",
      answer:
        "For the latest pricing, offers and availability, submit the enquiry form and our team will contact you.",
    },
    {
      question: "How can I arrange a site visit?",
      answer:
        "Select Site Visit in the enquiry form, enter your preferred date and submit your details. Our team will contact you.",
    },
  ];

  // Convert common YouTube URLs into embed URLs
  const getYoutubeEmbedUrl = (url) => {
    if (!url || url === "ADD_YOUR_YOUTUBE_LINK_HERE") return "";

    try {
      const parsedUrl = new URL(url);

      let videoId = "";

      if (parsedUrl.hostname.includes("youtu.be")) {
        videoId = parsedUrl.pathname.slice(1);
      } else if (parsedUrl.pathname.includes("/shorts/")) {
        videoId = parsedUrl.pathname.split("/shorts/")[1]?.split("/")[0];
      } else if (parsedUrl.pathname.includes("/embed/")) {
        videoId = parsedUrl.pathname.split("/embed/")[1]?.split("/")[0];
      } else {
        videoId = parsedUrl.searchParams.get("v");
      }

      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : "";
    } catch {
      return "";
    }
  };

  const embedUrl = getYoutubeEmbedUrl(youtubeLink);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9+ ]{10,15}$/.test(formData.phone.trim())) {
      alert("Please enter a valid phone number.");
      return;
    }

    const message = `
Hello Bhoomatha Group,

New Website Enquiry

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Date of Visit: ${formData.date || "Not specified"}
Interested In: ${formData.service}

Please contact this customer.
`;

    const whatsappUrl = `https://wa.me/919441930929?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");

    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      service: "",
    });
  };

  return (
    <section className="w-full bg-white">

      {/* ================= YOUTUBE VIDEO ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-[#053279] mb-7">
          Project Video
          <span className="block w-16 h-1 bg-[#FBBD23] mx-auto mt-3 rounded-full" />
        </h2>

        <div className="w-full max-w-5xl mx-auto aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
          {embedUrl ? (
            <iframe
              src="https://www.youtube.com/embed/83S_vRJBQrM"
              title="Project Video"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-6">
              <p className="text-[#053279] font-semibold text-lg">
                YouTube video will appear here
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Add your YouTube video link in the youtubeLink variable.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ================= FAQ + CONTACT ================= */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">

            {/* FAQ SECTION */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#053279] mb-6">
                FAQ's
                <span className="block w-14 h-1 bg-[#FBBD23] mt-3 rounded-full" />
              </h2>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="rounded-md overflow-hidden border border-gray-100"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFaq(
                          activeFaq === index ? -1 : index
                        )
                      }
                      className={`w-full min-h-[64px] px-4 py-4 flex items-center justify-between gap-4 text-left transition ${
                        activeFaq === index
                          ? "bg-[#FBBD23]/20 text-[#053279]"
                          : "bg-gray-100 text-gray-900 hover:bg-[#FBBD23]/10"
                      }`}
                    >
                      <span className="text-sm sm:text-base font-semibold">
                        {faq.question}
                      </span>

                      {activeFaq === index ? (
                        <ChevronUp
                          size={20}
                          className="shrink-0 text-[#053279]"
                        />
                      ) : (
                        <ChevronDown
                          size={20}
                          className="shrink-0 text-gray-600"
                        />
                      )}
                    </button>

                    {activeFaq === index && (
                      <div className="px-4 py-4 bg-white text-sm text-gray-600 leading-7 border-t border-gray-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CONTACT FORM */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#053279] mb-6">
                Contact Us
                <span className="block w-14 h-1 bg-[#FBBD23] mt-3 rounded-full" />
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* NAME + EMAIL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full h-14 px-4 border border-gray-300 rounded-md outline-none text-sm focus:border-[#FBBD23]"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full h-14 px-4 border border-gray-300 rounded-md outline-none text-sm focus:border-[#FBBD23]"
                  />
                </div>

                {/* PHONE + DATE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Phone/WhatsApp Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full h-14 px-4 border border-gray-300 rounded-md outline-none text-sm focus:border-[#FBBD23]"
                  />

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full h-14 px-4 border border-gray-300 rounded-md outline-none text-sm text-gray-600 focus:border-[#FBBD23]"
                  />
                </div>

                {/* SERVICE */}
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full h-14 px-4 border border-gray-300 rounded-md outline-none text-sm text-gray-600 focus:border-[#FBBD23]"
                >
                  <option value="" disabled>
                    Select Service
                  </option>
                  <option value="Site Visit">Site Visit</option>
                  <option value="Project Info">Project Info</option>
                  <option value="Sales">Sales</option>
                </select>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#FBBD23] rounded-full border border-[#053279] text-[#053279] font-semibold text-sm hover:bg-[#FBBD23] hover:border-[#FBBD23] transition-all duration-300"
                >
                  <Send size={16} />
                  Submit
                </button>

              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoFAQContact;
