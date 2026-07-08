import React from "react";

export default function MarketplaceSection({ t, navigate }) {
  return (
    <section className="w-full">
      <div className="relative overflow-hidden min-h-[720px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center scale-[1.02]"
          style={{
            backgroundImage: `
            url("https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2000&q=90")
          `,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/85 via-[#1C1C1C]/70 to-[#C9A84C]/20" />

        <div className="absolute inset-0 bg-[#0A0A0A]/15" />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 lg:px-6">
          <div className=" ">
            <h2 className="text-white text-[32px] md:text-[58px] font-black leading-[1] mb-10">
              {t.marketplace.heading}
              <br />
              <span className="text-[#C9A84C]">{t.marketplace.highlight}</span>
            </h2>

            <p className="text-[#E8D5A3] text-[20px] md:text-[33px] leading-[1.55] max-w-[900px]">
              {t.marketplace.body}
            </p>
            <p className="text-[#E8D5A3] text-[20px] md:text-[33px] leading-[1.55] mb-12 max-w-[900px]">{t.marketplace.secondaryBody}</p>
            <button 
              onClick={() => navigate && navigate('/marketplace')}
              className="bg-[#C9A84C] hover:bg-[#b89538] text-[#0A0A0A] px-5 py-3 text-lg font-bold rounded-xl transition shadow-2xl">
              {t.marketplace.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
