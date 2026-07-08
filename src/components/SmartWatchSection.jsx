import React from "react";
import smartwatch from "../assets/watch.png";
import {
  FiClock,
  FiBell,
  FiCalendar,
  FiBarChart2,
} from "react-icons/fi";

export default function SmartPrecisionSection({ t, navigate }) {
  const features = [
    { icon: <FiClock />, title: t.smartwatch.features[0] },
    { icon: <FiBell />, title: t.smartwatch.features[1] },
    { icon: <FiCalendar />, title: t.smartwatch.features[2] },
    { icon: <FiBarChart2 />, title: t.smartwatch.features[3] },
  ];

  return (
    <section className="bg-[#F7F3E8] py-20 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="w-full lg:w-[30%] flex justify-center">
            <div className="relative">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-[#E8D5A3] rounded-full blur-[120px] opacity-50" />

              <img
                src={smartwatch}
                alt="AONE COURTS Watch"
                className="relative w-[520px] max-w-full object-contain drop-shadow-[0_35px_55px_rgba(0,0,0,.28)]"
              />
            </div>
          </div>

          <div className="w-full lg:w-[70%] flex flex-col">
            <h2 className="text-[#C9A84C] font-black leading-[1.05] text-[24px] md:text-[42px] mb-6">
              {t.smartwatch.heading}
              <br />
              {t.smartwatch.subheading}
            </h2>

            <p className="text-[#1C1C1C] md:text-[18px] leading-[2] max-w-[900px] mb-16">
              {t.smartwatch.body}
            </p>

            <div className="flex flex-wrap lg:flex-nowrap justify-between gap-y-10 mb-16">
              {features.map((item) => (
                <div key={item.title} className="flex flex-col items-center mx-auto min-w-[170px]">
                  <div className="text-[#C9A84C] text-[38px] mb-4">{item.icon}</div>

                  <p className="whitespace-pre-line text-center text-[#0A0A0A] text-[18px] leading-tight">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            <button 
              onClick={() => navigate && navigate('/login')}
              className="self-center lg:self-start bg-[#C9A84C] text-[#0A0A0A] px-5 py-3 text-lg font-bold mx-auto rounded-xl hover:translate-y-[-2px] hover:bg-[#b79638] transition">
              {t.smartwatch.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
