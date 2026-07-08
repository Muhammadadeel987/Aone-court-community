import React from "react";
import { FiInstagram, FiMail, FiPhone } from "react-icons/fi";
import logo from "../assets/AONE-logo.png";

const Footer = ({ t, onRegisterClick, navigate }) => {
  const faqLinks = [
    { label: t.footer.items.faqs[0], path: '/cms-faqs' },
    { label: t.footer.items.faqs[1], path: '/aone-community' },
    { label: t.footer.items.faqs[2], path: '/app-faqs' },
  ];

  const quickLinks = [
    { label: t.footer.items.quickLinks[0], path: '/terms' },
    { label: t.footer.items.quickLinks[1], path: '/privacy' },
    { label: t.footer.items.quickLinks[2], path: '/privacy' }, // Cookie policy links to privacy for now
  ];

  const handleLinkClick = (path) => {
    if (navigate) {
      navigate(path);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="bg-white py-[80px]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-start">
          <div>
            <img
              src={logo}
              alt="AONE Courts"
              className="w-20 h-20 object-contain"
            />
          </div>
        <div className="flex gap-4 justify-between sm:gap-12 sm:justify-start lg:justify-between">
          <div>
            <h3 className="text-2xl font-bold text-[#C9A84C] border-b-2 border-[#C9A84C] inline-block pb-1 mb-4">
              {t.footer.faqs}
            </h3>

            <ul className="space-y-3 text-sm text-gray-500">
              {faqLinks.map((item) => (
                <li 
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className="hover:text-[#C9A84C] cursor-pointer !font-['Montserrat'] transition"
                >
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="font-['Montserrat']">
            <h3 className="text-2xl font-bold text-[#C9A84C] border-b-2 border-[#C9A84C] inline-block pb-1 mb-4">
              {t.footer.quickLinks}
            </h3>

            <ul className="space-y-3 !font-['Montserrat'] text-gray-500">
              {quickLinks.map((item) => (
                <li 
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className="hover:text-[#C9A84C] cursor-pointer !font-['Montserrat'] transition"
                >
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

          <div className="flex md:justify-end gap-3 mt-8 md:mt-32 md:mt-28">
            <SocialIcon>
              <FiInstagram size={17} />
            </SocialIcon>
            <SocialIcon>
              <FiMail size={17} />
            </SocialIcon>
            <SocialIcon>
              <FiPhone size={17} />
            </SocialIcon>
          </div>
        </div>

        <div className="flex gap-3 mt-8 md:ml-[265px] flex-wrap">
          <button className="bg-[#C9A84C] text-[#0A0A0A] px-5 py-3 whitespace-nowrap rounded-md text-sm font-semibold hover:bg-[#E8D5A3] transition">
            {t.footer.buttons.download}
          </button>

          <button
            type="button"
            onClick={onRegisterClick}
            className="border border-[#C9A84C] text-[#C9A84C] px-5 py-3 whitespace-nowrap rounded-md text-sm font-semibold hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition"
          >
            {t.footer.buttons.register}
          </button>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 text-center">
          <p className="text-sm text-gray-400 !font-['Montserrat']">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ children }) => {
  return (
    <div className="w-9 h-9 rounded-md border border-[#C9A84C] flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition cursor-pointer">
      {children}
    </div>
  );
};

export default Footer;

