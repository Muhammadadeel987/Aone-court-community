import React from 'react'
import { FaEye, FaLightbulb, FaBullseye, FaCrosshairs } from 'react-icons/fa'

export default function AboutLandingPage({ t }) {
  const content = t.pages.about

  return (
    <>
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>

            <h2 className="text-5xl lg:text-4xl mb-6 font-bold text-[#C9A84C] leading-tight">
              {content.title}
            </h2>

            <p className="leading-9 text-gray-600 font-['Montserrat']">
              {content.subtitle}
            </p>

          </div>

          <div className="relative flex justify-center items-center h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500"
              alt=""
              className="absolute left-0 top-16 w-36 h-64 object-cover rounded-xl shadow-2xl rotate-[-10deg]"
            />

            <img
              src="https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=500"
              alt=""
              className="absolute left-24 top-0 w-40 h-72 object-cover rounded-xl shadow-2xl rotate-[-6deg]"
            />

            <img
              src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=500"
              alt=""
              className="absolute left-56 top-20 w-36 h-60 object-cover rounded-xl shadow-2xl rotate-[5deg]"
            />

            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500"
              alt=""
              className="absolute left-80 top-6 w-36 h-72 object-cover rounded-xl shadow-2xl rotate-[8deg]"
            />

            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500"
              alt=""
              className="absolute left-[25rem] top-14 w-36 h-64 object-cover rounded-xl shadow-2xl rotate-[12deg]"
            />
          </div>
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden py-24">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1800')",
        }}
      />

      <div className="absolute inset-0 bg-[#0A0A0A]/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 via-transparent to-transparent" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-6">
        <div className="flex flex-col gap-16">
          <div className="space-y-10">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/15 flex items-center justify-center">
                  <FaEye className="text-[#C9A84C]" size={24} />
                </div>

                <h3 className="text-2xl font-bold text-[#0A0A0A]">{content.cards[0]?.title || 'Vision'}</h3>
              </div>

              <p className="text-gray-600 leading-7 text-sm">
                {content.cards[0]?.desc || 'Our vision is to create a connected sports ecosystem where clubs, players, coaches, and communities thrive together.'}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/15 flex items-center justify-center">
                  <FaLightbulb className="text-[#C9A84C]" size={24} />
                </div>

                <h3 className="text-2xl font-bold text-[#0A0A0A]">{content.cards[1]?.title || 'Mission'}</h3>
              </div>

              <p className="text-gray-600 leading-7 text-sm">
                {content.cards[1]?.desc || 'Our mission is to empower sports communities by providing a comprehensive platform that streamlines club management, enhances engagement, and drives growth.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-3 bg-[#C9A84C]/10 rounded-[40px] blur-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=1200"
              alt="Sports Court"
              className="relative w-full h-[300px] md:h-[700px] object-cover rounded-[40px] shadow-2xl  lg:rotate-[-6deg]"
            />
          </div>

          <div className="space-y-10">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-[#C9A84C]/10 flex items-center justify-center">
                  <FaBullseye className="text-[#C9A84C]" size={26} />
                </div>
                <h2 className="text-2xl font-bold text-[#0A0A0A]">{content.cards[0]?.title || 'Aim'}</h2>
              </div>
              <p className="text-gray-600 leading-9 text-sm">
                To revolutionize sports club management through a modern digital ecosystem that connects clubs, players, coaches and communities. We strive to simplify daily operations, improve engagement and create memorable experiences through innovative technology.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-[#C9A84C]/10 flex items-center justify-center">
                  <FaCrosshairs className="text-[#C9A84C]" size={26} />
                </div>
                <h2 className="text-2xl font-bold text-[#0A0A0A]">{content.cards[1]?.title || 'Objective'}</h2>
              </div>
              <p className="text-gray-600 leading-9 text-sm">
                Our objective is to provide an intuitive platform for court bookings, memberships, tournaments, coaching, financial insights and player management. We help sports organizations streamline operations while building stronger communities and delivering an exceptional experience for every user.
              </p>
            </div>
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
            Are our <span className="text-[#C9A84C]">VMAO</span> aligned with your goals?
          </h2>

          <div className="flex flex-col sm:flex-row gap-5">
            <button className="px-5 py-3 text-lg font-bold  rounded-xl bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#E8D5A3] transition-all duration-300 shadow-xl">
              {t.hero.cta}
            </button>

            <button className="px-5 py-3 text-lg font-bold  rounded-xl border border-[#E8D5A3] bg-white/10 backdrop-blur-md text-white hover:bg-[#E8D5A3] hover:text-[#0A0A0A] transition-all duration-300">
              {t.footer.buttons.register}
            </button>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

