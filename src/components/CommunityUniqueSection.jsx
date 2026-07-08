import React, { useState } from "react";

export default function CommunityUniqueSection({ t, navigate }) {
  const [active, setActive] = useState("clubs");

  const sections = t.community.sections;
  const imageUrls = {
    clubs: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa",
    players: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3",
    coaches: "https://images.unsplash.com/photo-1566753323558-f4e0952af115",
  };

  return (
    <section className="w-full desktop:max-w-[1200px] desktop:mx-auto h-auto overflow-hidden">
      <div className="flex h-full">
        {sections.map((section) => {
          const expanded = active === section.id;

          return (
            <div
              key={section.id}
              onClick={expanded ? undefined : () => setActive(section.id)}
              className={`relative transition-all duration-700 ease-in-out overflow-hidden ${
                expanded ? "flex-[12]" : "flex-[1] cursor-pointer"
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `
                    linear-gradient(
                      rgba(0,0,0,.72),
                      rgba(0,0,0,.72)
                    ),
                    url(${imageUrls[section.id]})
                  `,
                }}
              />

              {expanded ? (
                <div className="relative z-10 px-12 lg:px-24 py-6 max-w-[760px]">
                  <h1 className="text-white text-[28px] md:text-[40px] font-black leading-none mb-8">
                    {t.community.heading}
                    <span className="text-[#C9A84C]"> {t.community.highlight} </span>
                    {t.community.unique}
                  </h1>

                  <div className="space-y-7">
                    {section.content.map((item) => (
                      <div key={item.title}>
                        <h3 className="text-[#C9A84C] !text-[28px] font-bold mb-2">
                          {item.title}
                        </h3>

                        <p className="text-[#E8D5A3] text-lg leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}

                    <button 
                      onClick={() => navigate && navigate('/login')}
                      className="mt-4 bg-[#C9A84C] hover:bg-[#b89538] text-[#0A0A0A] px-3 lg:px-5 py-2 lg:py-3 lg:text-lg font-bold rounded-xl transition">
                      {section.button}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 h-full flex flex-col justify-end items-center pb-8">
                  <div className="rotate-180 text-white text-[30px] [writing-mode:vertical-rl]">
                    {section.sideTitle}
                  </div>

                  <button
                    onClick={() => setActive(section.id)}
                    className="mt-6 text-[#C9A84C] text-[42px] hover:scale-125 transition"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
