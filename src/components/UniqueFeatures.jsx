import React from 'react';
import {
  HiOutlineQuestionMarkCircle,
  HiOutlineHandThumbUp,
  HiOutlineUserGroup,
} from 'react-icons/hi2';

import transparentphone from '../assets/transparent phone.png';
import aiIcon from '../assets/2user.jpg';
import ratingIcon from '../assets/ai png.webp';
import vsIcon from '../assets/3user.jpg';

const defaultFeatures = [
  {
    icon: HiOutlineQuestionMarkCircle,
    text: 'AI Q&A for all sports',
  },
  {
    icon: HiOutlineHandThumbUp,
    text: 'Group Ratings: Boost team spirit with competitive perks and progress.',
  },
  {
    icon: HiOutlineUserGroup,
    text: 'Real-time matchmaking and club discovery.',
  },
];

export default function UniqueFeatures({ t }) {
  const content = t?.uniqueFeatures || {
    title: 'Unique Features',
    button: 'Download the App',
    items: defaultFeatures.map((item) => ({ text: item.text })),
  };

  const features = (content.items || defaultFeatures.map((item) => ({ text: item.text }))).map((item, index) => ({
    icon: [HiOutlineQuestionMarkCircle, HiOutlineHandThumbUp, HiOutlineUserGroup][index] || HiOutlineQuestionMarkCircle,
    text: item.text,
  }));

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 lg:gap-20 items-center">
          <div className="relative flex justify-center items-center h-[300px] lg:min-h-[520px]">
            <img src={transparentphone} alt="Phone" className="relative z-10 w-full max-w-md" />
            <img src={aiIcon} alt="" className="absolute left-6 md:left-12 top-16 md:top-48 w-16 animate-float" />
            <img src={ratingIcon} alt="" className="absolute top-0 lg:top-20 left-1/4 -translate-x-20 w-20 animate-float delay-200" />
            <img src={vsIcon} alt="" className="absolute top-2 sm:top-16 ml-8 md:ml-0 z-50 left-1/2 translate-x-10 w-20 animate-float delay-500" />
          </div>

          <div>
            <h2 className="font-bold mb-10" style={{ fontSize: '26px', color: '#0A0A0A' }}>
              {content.title}
            </h2>

            <div className="space-y-6">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-5 rounded-2xl border border-[#E8D5A3] bg-white p-7 shadow-sm hover:shadow-lg transition"
                  >
                    <Icon size={30} className="text-[#C9A84C] flex-shrink-0" />

                    <p style={{ fontSize: '16px', color: '#1C1C1C', lineHeight: '1.8' }}>
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <button className="mt-10 text-sm px-5 py-2.5 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-semibold hover:bg-[#E8D5A3] transition">
              {content.button}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
