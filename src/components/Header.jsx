import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  Home,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Menu,
  X,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import logo from "../assets/images/bhoomatha logoH.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);

  const navItems = [
    { label: "About Us", to: "/aboutus" },
    {
      label: "Projects",
      to: "/projects",
      dropdown: [
        { label: "SVN", to: "/projects/SVN-SwapnlokPage" },
        { label: "CMR Gold Fields", to: "/projects/CMR-GoldfieldsPage" },
        { label: "Nature Valley", to: "/projects/Nature-ValleyPage" },
        { label: "Purnasai", to: "/projects/Purna-SaiPage" },
        { label: "Sugandha Meadows", to: "/projects/Sugundha-MeadowsPage" },
      ],
    },
    { label: "Gallery", to: "/Gallery" },
    { label: "Contact Us", to: "/contact" },
  ];

  const socialLinks = [
    { Icon: Facebook, link: "#" },
    { Icon: Twitter, link: "#" },
    { Icon: Instagram, link: "#" },
    { Icon: Youtube, link: "#" },
    { Icon: Linkedin, link: "#" },
    { Icon: Sparkles, link: "#" },
  ];

  const bookNowLink =
    "https://wa.me/919441930929?text=Hello%2C%20I%20am%20interested%20in%20booking%20a%20property.%20Please%20share%20the%20details.";

  const siteVisitLink =
    "https://wa.me/916303699357?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20site%20visit.%20Please%20share%20the%20details.";

  return (
    <>
      <header className="w-full relative z-50">

        {/* ================= TOP BLUE BAR ================= */}
        <div className="bg-[#053279] text-white min-h-[45px]">

          <div className="max-w-[1500px] mx-auto px-5 lg:px-2 py-2 sm:py-0 min-h-[45px] flex flex-col sm:flex-row items-center justify-between">

            {/* EMAIL */}
            <a
              href="mailto:khadarbhoomatha@gmail.com"
              className="flex items-center gap-3 text-white !no-underline text-[13px] sm:text-[16px] md:text-[18px]"
            >
              <Mail size={15} fill="white" strokeWidth={1.5} />
              <span>khadarbhoomatha@gmail.com</span>
            </a>

            {/* MOBILE BOOK NOW + SITE VISIT BUTTONS */}
            <div className="flex sm:hidden items-center justify-center gap-3 w-full mt-3 mb-2">

              <a
                href={bookNowLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-lead-cta"
              >
                <span>Book Now</span>
                <span className="cta-arrow">↗</span>
              </a>

              <a
                href={siteVisitLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-lead-cta"
              >
                <span>Site Visit</span>
                <span className="cta-arrow">↗</span>
              </a>

            </div>

            {/* SOCIAL ICONS - DESKTOP */}
            <div className="hidden sm:flex items-center gap-[19px]">
              {socialLinks.map(({ Icon, link }, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white hover:text-gray-300 transition"
                >
                  <Icon size={17} strokeWidth={2.5} />
                </a>
              ))}
            </div>

          </div>
        </div>

        {/* ================= MAIN NAVBAR ================= */}
        <div className="bg-white shadow-sm">
          <div className="max-w-[1500px] mx-auto px-5 lg:px-2">

            <div className="h-[90px] sm:h-[110px] flex items-center justify-between">

              {/* LOGO */}
              <Link to="/" className="flex-shrink-0 no-underline">
                <img
                  src={logo}
                  alt="Bhoomatha Group"
                  className="w-[155px] sm:w-[185px] h-auto object-contain"
                />
              </Link>

              {/* DESKTOP NAVIGATION */}
              <nav className="hidden lg:flex items-center gap-[48px] ml-auto mr-auto">

                <Link
                  to="/"
                  className="text-black hover:text-[#0B3479] transition"
                  aria-label="Home"
                >
                  <Home size={18} fill="black" strokeWidth={2.5} />
                </Link>

                {navItems.map((item, index) => (
                  <div
                    key={index}
                    className="relative"
                    onMouseEnter={() =>
                      item.dropdown && setProjectOpen(true)
                    }
                    onMouseLeave={() =>
                      item.dropdown && setProjectOpen(false)
                    }
                  >
                    <Link
                      to={item.to}
                      className="flex items-center gap-1 text-[18px] font-semibold text-black hover:text-[#0B3479] !no-underline whitespace-nowrap transition"
                    >
                      {item.label}

                      {item.dropdown && (
                        <ChevronDown
                          size={15}
                          className={`transition-transform ${
                            projectOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </Link>

                    {/* PROJECT DROPDOWN */}
                    {item.dropdown && projectOpen && (
                      <div className="absolute left-0 top-full pt-5 w-[220px] z-50">
                        <div className="bg-white shadow-xl border border-gray-100 rounded-md py-2">
                          {item.dropdown.map((sub, i) => (
                            <Link
                              key={i}
                              to={sub.to}
                              onClick={() => setProjectOpen(false)}
                              className="block px-5 py-3 text-[14px] font-medium text-black hover:bg-[#FBBD23] hover:text-white !no-underline transition"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* DESKTOP RIGHT SIDE CONTENT */}
              <div className="hidden lg:flex flex-col items-center justify-center min-w-[360px]">

                {/* PHONE NUMBERS */}
                <a
                  href="tel:+919441930929"
                  className="flex items-center gap-3 text-black !no-underline font-semibold text-[18px] mb-4"
                >
                  <Phone size={15} fill="black" />
                  <span>+91 94419 30929</span>
                  <span>+91 63036 99357</span>
                </a>

                {/* DESKTOP WHATSAPP BUTTONS */}
                <div className="flex items-center gap-4 w-full">

                  <a
                    href={bookNowLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="premium-cta"
                  >
                    <span>Book Now</span>
                    <span className="cta-arrow">↗</span>
                  </a>

                  <a
                    href={siteVisitLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="premium-cta"
                  >
                    <span>Site Visit</span>
                    <span className="cta-arrow">↗</span>
                  </a>

                </div>
              </div>

              {/* MOBILE MENU BUTTON */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden text-[#0B3479]"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={30} /> : <Menu size={30} />}
              </button>

            </div>

            {/* ================= MOBILE NAVIGATION ================= */}
            {isOpen && (
              <nav className="lg:hidden bg-white border-t border-gray-200 py-4">

                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-black font-semibold !no-underline"
                >
                  Home
                </Link>

                {navItems.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center px-4 py-3">

                      <Link
                        to={item.to}
                        onClick={() => {
                          setIsOpen(false);
                          setProjectOpen(false);
                        }}
                        className="text-black font-semibold !no-underline"
                      >
                        {item.label}
                      </Link>

                      {item.dropdown && (
                        <button
                          onClick={() => setProjectOpen(!projectOpen)}
                          className="text-black"
                          aria-label="Toggle projects"
                        >
                          <ChevronDown
                            className={projectOpen ? "rotate-180" : ""}
                          />
                        </button>
                      )}
                    </div>

                    {item.dropdown && projectOpen && (
                      <div className="bg-gray-50">
                        {item.dropdown.map((sub, i) => (
                          <Link
                            key={i}
                            to={sub.to}
                            onClick={() => {
                              setIsOpen(false);
                              setProjectOpen(false);
                            }}
                            className="block px-8 py-3 text-gray-700 !no-underline"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* MOBILE CONTACT BUTTONS */}
                <div className="flex gap-3 px-4 pt-4">
                  <a
                    href={bookNowLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-menu-cta"
                  >
                    Book Now ↗
                  </a>

                  <a
                    href={siteVisitLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-menu-cta"
                  >
                    Site Visit ↗
                  </a>
                </div>

              </nav>
            )}
          </div>
        </div>
      </header>

      {/* ================= FLOATING RIGHT SIDE ICON ================= */}
      <div className="fixed right-0 top-[44%] z-[60]">
        <button
          aria-label="Quick assistance"
          className="w-[43px] h-[49px] bg-[#171717] text-[#E5F000] flex items-center justify-center rounded-l-lg shadow-lg"
        >
          <Sparkles size={29} strokeWidth={3} />
        </button>
      </div>

      {/* ================= BUTTON ANIMATIONS ================= */}
      <style>{`

        /* DESKTOP CTA */
        .premium-cta {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          flex: 1;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 50px;
          background: #FBBD23;
          color: #ffffff !important;
          border: 1px solid #000000;
          text-decoration: none !important;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.3px;
          box-shadow: 0 3px 8px rgba(5, 50, 121, 0.2);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .premium-cta::before,
        .mobile-lead-cta::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            110deg,
            transparent,
            #08418f,
            transparent
          );
          transform: skewX(-25deg);
          animation: ctaShine 3s ease-in-out infinite;
        }

        .premium-cta:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 7px 18px rgba(5, 50, 121, 0.35);
          background: #08418f;
        }

        .cta-arrow {
          font-size: 15px;
          transition: transform 0.3s ease;
        }

        .premium-cta:hover .cta-arrow {
          transform: translate(3px, -3px);
          color: #FBBD23;
        }

        /* MOBILE TOP BAR CTA */
        .mobile-lead-cta {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          flex: 1;
          max-width: 165px;
          height: 39px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 50px;
          background: #FBBD23;
          color: #053279 !important;
          border: 1.5px solid white;
          text-decoration: none !important;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.3px;
          box-shadow: 0 0 0 0 rgba(251, 189, 35, 0.7);
          animation: mobilePulse 2s infinite;
        }

        .mobile-lead-cta .cta-arrow {
          font-size: 17px;
        }

        .mobile-lead-cta:active {
          transform: scale(0.96);
        }

        /* MOBILE MENU CTA */
        .mobile-menu-cta {
          position: relative;
          flex: 1;
          text-align: center;
          padding: 12px 8px;
          border-radius: 50px;
          background: #FBBD23;
          color: #053279 !important;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none !important;
          border: 1px solid #053279;
          animation: mobilePulse 2s infinite;
        }

        @keyframes mobilePulse {
          0% {
            box-shadow: 0 0 0 0 rgba(251, 189, 35, 0.65);
          }
          70% {
            box-shadow: 0 0 0 7px rgba(251, 189, 35, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(251, 189, 35, 0);
          }
        }

        @keyframes ctaShine {
          0%, 15% {
            left: -120%;
          }
          65%, 100% {
            left: 160%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .premium-cta::before,
          .mobile-lead-cta::before,
          .mobile-lead-cta,
          .mobile-menu-cta {
            animation: none;
          }
        }

      `}</style>
    </>
  );
};

export default Header;
