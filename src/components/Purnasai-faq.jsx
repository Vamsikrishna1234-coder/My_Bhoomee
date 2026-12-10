
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const PurnaSaiFAQContact = () => {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "",
    message: "",
  });

  const faqs = [
    {
      question: "What documents should I check before buying a property?",
      answer:
        "Before purchasing a property, you should verify the title deed, ownership documents, approved layout plan, encumbrance certificate, and other relevant legal documents. You can contact our team for project-related information.",
    },
    {
      question: "What is the price range of properties in Purna Sai?",
      answer:
        "For the latest pricing, plot availability, and payment details at Purna Sai Township, please contact our sales team. Our representatives will help you with the available options.",
    },
    {
      question: "Where is the Purna Sai Township located?",
      answer:
        "Purna Sai Township by Bhoomatha Group is located near Visakhapatnam. Contact our team for the exact project location and Google Maps directions.",
    },
    {
      question: "What are the key highlights of the Purna Sai Township project?",
      answer:
        "The project highlights include a VMRDA-approved gated community, 40 ft. BT roads, electrification, parks and playgrounds, avenue plantation, clubhouse facilities, and 24/7 security.",
    },
    {
      question: "What types of properties are available?",
      answer:
        "Please contact our sales team to know about the currently available plot options, sizes, and project inventory at Purna Sai Township.",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Bhoomatha Group,

I am interested in Purna Sai Township.

Here are my details:

Name: ${formData.name}
Email: ${formData.email}
Phone/WhatsApp: ${formData.phone}
Date of Visit: ${formData.date}
Service Interested In: ${formData.service}
Message: ${formData.message}

Please contact me with more information about the project.

Thank you.
    `.trim();

    const whatsappURL = `https://wa.me/919441930929?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="w-full bg-white py-14 md:py-20 px-5 md:px-10 lg:px-16">
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

        {/* ================= FAQ SECTION ================= */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-7">
            FAQ's
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#f4f4f4] border border-gray-100 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFAQ(activeFAQ === index ? null : index)
                  }
                  className="w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 text-left"
                >
                  <span className="text-black font-bold text-sm md:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-gray-600 transition-transform duration-300 ${
                      activeFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeFAQ === index && (
                  <div className="px-5 md:px-6 pb-5">
                    <div className="border-t border-gray-300 pt-4">
                      <p className="text-gray-600 text-sm leading-7">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ================= CONTACT FORM ================= */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-7">
            Contact us
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* NAME AND EMAIL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter Your Name"
                required
                className="w-full h-14 border border-gray-300 rounded px-4 text-sm outline-none focus:border-[#053279] transition"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email Address"
                required
                className="w-full h-14 border border-gray-300 rounded px-4 text-sm outline-none focus:border-[#053279] transition"
              />
            </div>

            {/* PHONE AND DATE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter Phone/WhatsApp Number"
                pattern="[0-9+\-\s]{10,15}"
                title="Please enter a valid phone number"
                required
                className="w-full h-14 border border-gray-300 rounded px-4 text-sm outline-none focus:border-[#053279] transition"
              />

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                required
                className="w-full h-14 border border-gray-300 rounded px-4 text-sm text-gray-500 outline-none focus:border-[#053279] transition"
              />
            </div>

            {/* SERVICE DROPDOWN */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#053279] z-10">
                Select Service
              </label>

              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full h-14 border border-gray-300 rounded px-4 text-sm text-gray-600 outline-none focus:border-[#053279] bg-white appearance-none cursor-pointer"
              >
                <option value="">Select service</option>
                <option value="Site visit">Site visit</option>
                <option value="Project Info">Project Info</option>
                <option value="Sales">Sales</option>
              </select>

              <ChevronDown
                size={18}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
              />
            </div>

            {/* MESSAGE FIELD */}
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter Your Message"
                rows={4}
                required
                className="w-full border border-gray-300 rounded px-4 py-4 text-sm outline-none focus:border-[#053279] transition resize-none"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-3">
              <button
                type="submit"
                className="px-8 py-3 rounded-full border border-[#053279] text-white bg-[#053279] font-semibold text-sm hover:bg-[#FBBD23] hover:text-white transition-all duration-300"
              >
                Submit
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};

export default PurnaSaiFAQContact;
