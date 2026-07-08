import React from 'react'
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import laptopImage from '../../assets/hero-slide-2.png'
import dashboard from '../../assets/dashboard.png'
import integrationimage from '../../assets/integration image.png'
import ctaBg from '../../assets/hero-slide-1.avif'
import {
  FaChartLine,
  FaBullhorn,
  FaSearch,
  FaBell,
  FaReceipt,
  FaDollarSign,
  FaBox,
  FaChartBar,
} from "react-icons/fa";
function ClubSmarter() {
  return (
    <section className="overflow-hidden bg-white py-8 md:py-16">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold leading-tight text-[#0A0A0A]">
              Your Club, 
              <span className="text-[#C9A84C]">Smarter.</span>
            </h2>
            <p className="mt-4 text-sm leading-9 text-gray-600">
              Run your sports club effortlessly with one powerful platform. Manage bookings,
              memberships, payments, tournaments, coaches and player engagement from a single
              dashboard.
            </p>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <img
              src={laptopImage}
              alt="Club dashboard"
              className="relative z-10 w-full max-w-xl object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.2)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function BookingSystem() {
  const features = [
    'Manually book games, even for walk-in or offline players.',
    'Receive automatic bookings when players reserve through the app.',
    'Manage extra services like coaching, yoga, fitness, or Pilates from one dashboard.',
  ]
  const integrationFeatures = [
    'Receive matchmaking traffic from new players',
    'Boost your reach and engagement without switching tools for more.',
  ]

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center py-20 md:py-24"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1800')",
      }}
    >
      <div className="absolute inset-0 bg-[#0A0A0A]/75"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 via-transparent to-transparent"></div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 lg:px-6">
        <div className="mb-16 text-center">
          <h2 className="text-xl lg:text-[26px] font-bold text-white">
            Two Ways to
            <span className="text-[#C9A84C]"> Get Started</span>
          </h2>
          <div className="mx-auto mt-5 h-1 w-28 bg-[#C9A84C]"></div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="grid items-center gap-14 p-6 lg:grid-cols-2 lg:p-14">
            <div className="relative flex justify-center">
              <img src={dashboard} alt="Dashboard" className="w-full max-w-xl" />
            </div>

            <div> 

              <h3 className="mt-3 mb-3 text-xl font-bold leading-tight text-[#0A0A0A]">
                Use Our
                <span className="text-[#C9A84C]"> In-App Booking System</span>
              </h3>

              <p className="mb-6 text-gray-600">
                Seamlessly manage bookings, schedules, courts, memberships, and player
                reservations from one centralized platform.
              </p>

              <div className="space-y-3">
                {features.map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-1 h-6 w-6 flex-shrink-0 text-[#C9A84C]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <p className="leading-8 text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl mt-10">
          <div className="grid items-center gap-14 p-4 lg:grid-cols-2 lg:p-14">
            <div> 

              <h3 className="mt-3 mb-3 text-xl font-bold leading-tight text-[#0A0A0A]">
                Use Our
                <span className="text-[#C9A84C]">Integrate Your Existing System</span>
              </h3>

              <p className="mb-6 text-gray-600">
                Already have a booking system? Great! Connect it with ACE to:
              </p>

              <div className="space-y-3">
                {integrationFeatures.map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-1 h-6 w-6 flex-shrink-0 text-[#C9A84C]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <p className="leading-8 text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative flex justify-center">
              <img src={integrationimage} alt="Integration" className="w-full max-w-xl" />
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col sm:flex-row justify-center gap-5">
          <button
            type="button"
            className="bg-[#C9A84C] text-[#0A0A0A] px-5 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 hover:bg-[#E8D5A3] hover:scale-105 shadow-xl"
          >
            Book Your Call
          </button>

          <button
            type="button"
            className="border border-[#E8D5A3] text-white px-5 py-2.5 text-sm font-bold rounded-xl  backdrop-blur-md bg-white/10 transition-all duration-300 hover:bg-[#E8D5A3] hover:text-[#0A0A0A] hover:border-[#E8D5A3]"
          >
            Register Your Club
          </button>
        </div>
      </div>
    </section>
  )
}

const addons = [
  {
    icon: FaChartLine,
    title: "Ad Campaigns",
    description:
      "Boost your club's visibility with sponsored posts.",
  },
  {
    icon: FaBullhorn,
    title: "Event Promotion",
    description:
      "Highlight your tournaments and leagues directly in the app.",
  },
  {
    icon: FaSearch,
    title: "Top Search Visibility",
    description:
      "Get featured at the top of club search results.",
  },
  {
    icon: FaBell,
    title: "Push Notifications",
    description:
      "Target your players with updates, offers, or event invites.",
  },
];

function ClubAddons() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2
            className="font-bold"
            style={{
              fontSize: "26px",
              color: "#C9A84C",
            }}
          >
            Supercharge Your Club with Add-Ons
          </h2>

          <p
            className="mt-4"
            style={{
              fontSize: "16px",
              color: "#1C1C1C",
            }}
          >
            Go beyond bookings with additional tools designed to grow and
            monetize your club.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-14">
          {addons.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl bg-white shadow-md p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon
                    size={24}
                    style={{ color: "#C9A84C" }}
                  />
                  <h3
                    className="font-semibold"
                    style={{
                      color: "#0A0A0A",
                      fontSize: "22px",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>

                <p
                  style={{
                    color: "#1C1C1C",
                    fontSize: "14px",
                    lineHeight: "1.6",
                  }}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-14">
          <button className="text-sm px-5 py-2.5 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-medium transition hover:bg-[#b99739]">
            Book Your Call
          </button>

          <button className="text-sm px-5 py-2.5 rounded-lg border border-[#C9A84C] text-[#0A0A0A] font-medium transition hover:bg-[#C9A84C] hover:text-[#0A0A0A]">
            Register Your Club
          </button>
        </div>
      </div>
    </section>
  );
}

const portalFeatures = [
  {
    icon: FaReceipt,
    text: "Issue invoices and receipts for players",
  },
  {
    icon: FaDollarSign,
    text: "Track daily expenses by category (maintenance, fuel, etc.)",
  },
  {
    icon: FaBox,
    text: "Log and monitor inventory purchases and rentals",
  },
  {
    icon: FaChartBar,
    text: "Access daily profit and inventory reports",
  },
];

function ClubPortal() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="font-bold"
            style={{
              fontSize: "26px",
              color: "#C9A84C",
            }}
          >
            Your Club Portal, Your Command Center
          </h2>

          <p
            className="mt-4"
            style={{
              fontSize: "16px",
              color: "#1C1C1C",
            }}
          >
            Your dedicated portal gives you full control over daily operations.
          </p>

          <div className="w-20 h-1 bg-[#C9A84C] rounded-full mx-auto mt-6"></div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-14 items-center mt-16">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src={laptopImage}
              className="w-full max-w-xl object-contain transform -scale-x-100"
            />
          </div>

          {/* Right */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6">
              {portalFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon
                      size={16}
                      className="mb-4"
                      style={{ color: "#C9A84C" }}
                    />

                    <p
                      style={{
                        fontSize: "13px",
                        color: "#1C1C1C",
                        lineHeight: "1.8",
                      }}
                    >
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 rounded-2xl bg-[#C9A84C] border border-light p-6">
              <p
                className="font-bold"
                style={{
                  fontSize: "14px",
                  color: "white",
                  lineHeight: "1.8",
                }}
              >
                All designed to help you make smarter decisions and run your
                club like a pro.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage: `url(${ctaBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0A0A0A]/70"></div>

      {/* Gold Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-[#0A0A0A]/55 to-[#C9A84C]/20"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
        {/* Heading */}
        <h2
          className="font-bold text-white"
          style={{ fontSize: "22px" }}
        >
          Ready to Elevate Your Club Experience?
        </h2>

        {/* Paragraph */}
        <p
          className="mt-6 text-white"
          style={{
            fontSize: "16px",
            lineHeight: "1.9",
          }}
        >
          Let's walk you through how AONE Court can transform your club.
          <br className="hidden md:block" />
          Get started today and become part of Pakistan's premium sports
          community.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <button className="text-sm px-5 py-2.5 rounded-lg bg-[#C9A84C] text-[#0A0A0A] font-semibold transition-all duration-300 hover:bg-[#E8D5A3] hover:scale-105">
            Book Your Call
          </button>

          <button className="text-sm px-5 py-2.5 rounded-lg border border-[#C9A84C] text-[#E8D5A3] font-semibold transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#0A0A0A] hover:scale-105">
            Register Your Club
          </button>
        </div>
      </div>
    </section>
  );
}

export default function CmsPage({ t }) {
  return (
    <InfoPageLayout title="" subtitle="">
      <ClubSmarter />
      <BookingSystem />
      <ClubAddons />
      <ClubPortal />
      <CTASection />
    </InfoPageLayout>
  )
}
