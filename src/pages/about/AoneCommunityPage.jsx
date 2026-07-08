import React from 'react'
import {
  HiOutlineCalendarDays,
  HiOutlineUserGroup,
  HiOutlineChartBarSquare,
  HiOutlineSparkles,
  HiArrowDownTray,
  HiOutlineCheckBadge,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";
import phoneImage from "../../assets/hero-slide-2.png"
import coachBg from "../../assets/hero-slide-3.jpg"
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import UniqueFeatures from '../../components/UniqueFeatures'

const features = [
  {
    icon: HiOutlineCalendarDays,
    title: "Book Courts",
    description: "Book courts instantly based on your location and availability.",
  },
  {
    icon: HiOutlineUserGroup,
    title: "Find Players",
    description: "Match with other players and join exciting community challenges.",
  },
  {
    icon: HiOutlineChartBarSquare,
    title: "Track Progress",
    description: "Track your health, match stats, join groups, chat, and earn rewards.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Premium",
    description: "Go Premium for ad-free play, unlimited messaging, and enhanced stats.",
  },
];

const coachFeatures = [
  {
    icon: HiOutlineCheckBadge, 
    description: "Verified coaches can manage bookings, training sessions, and availability.",
  },
  {
    icon: HiOutlineCalendarDays, 
    description: "Sync calendars seamlessly with clubs and players.",
  },
  {
    icon: HiOutlineCurrencyDollar, 
    description: "Grow your coaching business through referrals and community engagement.",
  },
];

export default function AoneCommunityPage({ t }) {
  const content = t?.pages?.community || {}
  const playerTitle = content.playerSectionTitle || 'For Players'
  const coachTitle = content.coachSectionTitle || 'For Coaches'
  const ctaTitle = content.ctaTitle || 'Ready to level up your sports'
  const ctaHighlight = content.ctaHighlight || 'experience?'
  const ctaPrimary = content.ctaPrimary || 'Book Your Call'
  const ctaSecondary = content.ctaSecondary || 'Register Your Club'
  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">

          <div className="grid lg:grid-cols-2 gap-20 items-center">
 
            <div className="relative flex justify-center">
 
              <div className="absolute w-[300px] lg:w-[400px] h-[300px] lg:h-[400px] mt-8 rounded-full bg-[#C9A84C] opacity-70"></div>
 
              <div className="absolute left-2 lg:-left-10 -top-12 lg:top-12 bg-white border border-[#E8D5A3] rounded-2xl shadow-lg px-3 lg:px-5 py-2 lg:py-4 flex items-center gap-2 lg:gap-4 z-20">

                <div className="w-10 lg:w-12 h-10 lg:h-12 rounded-xl bg-[#C9A84C] flex items-center justify-center">
                  <HiArrowDownTray
                    size={24}
                    className="text-[#0A0A0A]"
                  />
                </div>

                <div>
                  <h4 className="text-sm lg:text-xl font-bold text-[#0A0A0A]">
                    250k
                  </h4>

                  <p className='text-sm md:text-[16px] text-[#1C1C1C]'>
                  
                    Download App
                  </p>
                </div>
              </div>
 
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/023/610/100/small/mobile-phone-device-cell-phone-of-electronic-mockup-phone-png.png"
                alt="AONE Court Mobile App"
                className="relative z-10 w-full max-w-md object-contain hover:scale-105 transition duration-500"
              />

            </div>
 
            <div className="max-w-[458px]">

              <h2
                className="font-bold leading-tight"
                style={{
                  fontSize: "36px",
                  color: "#C9A84C",
                }}
              >
                {content.title} <span className="text-[#1C1C1C]"></span>
              </h2>

              <p
                className="mt-6"
                style={{
                  fontSize: "16px",
                  color: "#1C1C1C",
                }}
              >
                 {content.subtitle}
              </p>

            </div>

          </div>

        </div>
      </section>

      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1800)`,
        }}
      >
        <div className="absolute inset-0 bg-[#0A0A0A]/75"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/65 to-transparent"></div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-6 py-24">
          <div className="max-w-xl">
            <h2
              className="font-bold text-white mb-12"
              style={{ fontSize: "26px" }}
            >
              {playerTitle}
            </h2>

            <div className="space-y-6">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group flex items-center gap-5 rounded-2xl bg-white border border-[#E8D5A3] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C9A84C]/10 group-hover:bg-[#C9A84C] transition">
                      <Icon
                        size={30}
                        className="text-[#C9A84C] group-hover:text-[#0A0A0A] transition"
                      />
                    </div>

                    <div>
                      <h3
                        className="font-semibold mb-2"
                        style={{
                          color: "#0A0A0A",
                          fontSize: "18px",
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        style={{
                          fontSize: "16px",
                          color: "#1C1C1C",
                          lineHeight: "1.8",
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <button className="text-sm px-5 py-2.5 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-semibold transition-all duration-300 hover:bg-[#E8D5A3] hover:scale-105">
                {content.playerCta || 'Create My Community'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: `url(${coachBg})`,
        }}
      >
        <div className="absolute inset-0 bg-[#0A0A0A]/70"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-[#0A0A0A]/90 via-[#0A0A0A]/55 to-transparent"></div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-6 py-24 mt-16">
          <div className="flex justify-end">
            <div className="w-full max-w-xl">
              <h2
                className="font-bold text-white mb-12"
                style={{ fontSize: "26px" }}
              >
                {coachTitle}
              </h2>

              <div className="space-y-6">
                {coachFeatures.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="group flex items-center gap-5 rounded-2xl bg-white border border-[#E8D5A3] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl group-hover:bg-[#C9A84C] transition">
                        <Icon
                          size={30}
                          className="text-[#C9A84C] group-hover:text-[#0A0A0A] transition"
                        />
                      </div>

                      <div>
                        <h3
                          className="font-semibold mb-2"
                          style={{
                            color: "#0A0A0A",
                            fontSize: "18px",
                          }}
                        > 
                        </h3>

                        <p
                          style={{
                            fontSize: "16px",
                            color: "#1C1C1C",
                            lineHeight: "1.8",
                          }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10">
                <button className="text-sm px-5 py-2.5 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-semibold transition-all duration-300 hover:bg-[#E8D5A3] hover:scale-105">
                  {content.coachCta || 'Download the App'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <UniqueFeatures />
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

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 md:py-20">
          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-10">
              {ctaTitle}
              <span className="text-[#C9A84C]">{ctaHighlight}</span>
            </h2>

            <div className="flex flex-col sm:flex-row gap-5">
              <button className="px-5 py-2.5 text-sm font-bold  rounded-xl bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#E8D5A3] transition-all duration-300 shadow-xl">
                {ctaPrimary}
              </button>

              <button className="px-5 py-2.5 text-sm font-bold  rounded-xl border border-[#E8D5A3] bg-white/10 backdrop-blur-md text-white hover:bg-[#E8D5A3] hover:text-[#0A0A0A] transition-all duration-300">
                {ctaSecondary}
              </button>
            </div>
          </div>
        </div>
      </section>

    </InfoPageLayout>
  )
}

