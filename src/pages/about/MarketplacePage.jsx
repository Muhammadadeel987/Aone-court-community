import React from 'react'
import {
  HiOutlineArrowPath,
  HiOutlineBanknotes,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheck,
  HiOutlineDocumentText,
  HiOutlinePresentationChartLine,
  HiOutlineShieldCheck,
  HiOutlineMapPin,
} from "react-icons/hi2";
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import padelkitimg from '../../assets/padel kit.png'
import marketplacepng from '../../assets/market place padel.webp'
import magnifier from '../../assets/magnifier.png'

const featuredImage = padelkitimg

const leftFeatures = [
  {
    icon: HiOutlineArrowPath,
    text: "Eco-friendly approach",
  },
  {
    icon: HiOutlineBanknotes,
    text: "Make back some of your investment",
  },
  {
    icon: HiOutlineArrowPath,
    text: "Keep good equipment in play",
  },
];

const rightFeatures = [
  {
    icon: HiOutlineChatBubbleLeftRight,
    text: "Built-in ratings and reviews",
  },
  {
    icon: HiOutlineDocumentText,
    text: "Report suspicious items instantly",
  },
  {
    icon: HiOutlineShieldCheck,
    text: "Trust-driven by community feedback",
  },
];

export default function MarketplacePage({ t }) {
  const content = t.pages.marketplace

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-xl">
              <h2
                className="font-bold leading-tight text-[#C9A84C]"
                style={{ fontSize: "36px" }}
              >
                Where Your Gear Finds Its Next Match
              </h2>

              <p
                className="mt-8 font-semibold text-[#C9A84C]"
                style={{
                  fontSize: "16px",
                  lineHeight: "1",
                }}
              >
                Where the community gears up, trades smart, and keeps the game going!
              </p>

              <p
                className="mt-6 text-[#1C1C1C]"
                style={{
                  fontSize: "16px",
                  lineHeight: "1.9",
                }}
              >
                Whether you're a beginner searching for your first racket or a seasoned player upgrading your gear, ACE's Marketplace is your one-stop-shop for all things sports, by the community, for the community.
              </p>

              <button className="mt-8 text-sm px-5 py-2.5 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-semibold transition-all duration-300 hover:bg-[#E8D5A3] hover:scale-105">
                Download the App
              </button>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                src={padelkitimg}
                alt="Marketplace"
                className="w-full max-w-[600px] object-contain transition duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: `url(${marketplacepng})`,
        }}
      >
        <div className="absolute inset-0 bg-[#0A0A0A]/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/75 via-[#0A0A0A]/45 to-[#0A0A0A]/70"></div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-6 py-24">
          <div className="grid lg:grid-cols-2 max-w-4xl ms-auto gap-8">
            <div>
              <h2 className="text-white font-bold mb-10" style={{ fontSize: "26px" }}>
                Buy & Sell Pre-Matched Gear
              </h2>

              <div className="space-y-5">
                {leftFeatures.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="flex items-center  gap-5 rounded-2xl bg-white p-6 border border-[#E8D5A3] shadow-lg"
                    >
                      <Icon size={28} className="text-[#C9A84C] flex-shrink-0" />
                      <p style={{ fontSize: "16px", color: "#1C1C1C", lineHeight: "1.8" }}>
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-white font-bold mb-10" style={{ fontSize: "26px" }}>
                Secure & Community-First
              </h2>

              <div className="space-y-5">
                {rightFeatures.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="flex items-center gap-5 rounded-2xl bg-white p-6 border border-[#E8D5A3] shadow-lg"
                    >
                      <Icon size={28} className="text-[#C9A84C] flex-shrink-0" />
                      <p style={{ fontSize: "16px", color: "#1C1C1C", lineHeight: "1.8" }}>
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <button className="text-sm px-5 py-2.5 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-semibold transition-all duration-300 hover:bg-[#E8D5A3] hover:scale-105">
              Download the App
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white pt-20 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src={magnifier}
                alt="Featured Listings"
                className="w-full max-w-[760px] object-contain"
              />
            </div>

            <div className="mb-10">
              <h2
                className="font-bold text-[#0A0A0A] mb-8"
                style={{ fontSize: "26px" }}
              >
                Featured Listings &amp; Boosts
              </h2>

              <div className="space-y-5">
                {[
                  {
                    icon: HiOutlineCheck,
                    text: "Be seen first",
                  },
                  {
                    icon: HiOutlineMapPin,
                    text: "Stay pinned to the top of the category",
                  },
                  {
                    icon: HiOutlinePresentationChartLine,
                    text: "Attract more views and faster deals",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="flex items-center gap-5 rounded-xl border border-[#E8D5A3] bg-white px-6 py-6 shadow-sm"
                    >
                      <Icon
                        className="text-[#C9A84C] flex-shrink-0"
                        size={28}
                      />

                      <p
                        className="text-[#1C1C1C]"
                        style={{
                          fontSize: "16px",
                          lineHeight: "1.8",
                        }}
                      >
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <button className="mt-10 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-semibold text-sm px-5 py-2.5 transition-all duration-300 hover:bg-[#E8D5A3]">
                Download the App
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1800')",
          }}
        />

        <div className="absolute inset-0 bg-[#0A0A0A]/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 via-transparent to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-10">
              Start Selling Today
            </h2>

            <div className="flex flex-col sm:flex-row gap-5">
              <button className="px-5 py-2.5 text-sm font-bold  rounded-xl bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#E8D5A3] transition-all duration-300 shadow-xl">
                Book Your Call
              </button>

              <button className="px-5 py-2.5 text-sm font-bold  rounded-xl border border-[#E8D5A3] bg-white/10 backdrop-blur-md text-white hover:bg-[#E8D5A3] hover:text-[#0A0A0A] transition-all duration-300">
                Register Your Club
              </button>
            </div>
          </div>
        </div>
      </section>
    </InfoPageLayout>
  )
}
