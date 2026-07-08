import React from 'react'
import whyChooseImage from '../../assets/why-choose-us.webp'
import proplayerimage from '../../assets/pro-player.jpg'

const features = [
  {
    id: 1,
    title: 'Book, Play, Shop & Repeat',
    description:
      'Book your courts instantly, shop premium gear, and spend more time playing instead of searching.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Connect',
    description:
      'Build your sports community, chat with teammates, organize matches, and stay connected effortlessly.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 7h10" />
        <path d="M7 12h10" />
        <path d="M7 17h7" />
        <path d="M4 20V4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v16" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Watch Yourself Level Up',
    description:
      'Track your performance, monitor your progress, and achieve your goals with detailed statistics.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 19V9" />
        <path d="M12 19V5" />
        <path d="M19 19v-7" />
        <path d="M3 19h18" />
      </svg>
    ),
  },
]



function PlayLikePro() {
  return (
    <section className="bg-white py-16 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center items-center">
            <img
              src={proplayerimage}
              alt="Football Player"
              className="w-full max-w-md  "
            />
          </div>

          <div> 

            <h2 className="text-xl font-bold text-[#0A0A0A] mt-3 mb-10">
              Play Like a <span className="text-[#C9A84C]">Pro</span>
            </h2>

            <div className="space-y-6">
              {features.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white border border-gray-200 rounded-2xl p-5 transition duration-300 hover:border-[#C9A84C] hover:shadow-xl"
                >
                  <div className="flex gap-5">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#0A0A0A] transition">
                      {item.icon}
                    </div>

                    <div>
                      <h3 className="font-bold text-[#0A0A0A] mb-3">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


export default function WhyChoosePage({ t }) {
  return (
    <>
      <section className="bg-white py-8 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl lg:text-3xl font-bold leading-tight text-[#C9A84C]">
                {t.pages.whyChoose.title}
              </h2>

              <p className="mt-8 leading-9 text-gray-600">
               {t.pages.whyChoose.subtitle}
              </p> 
            </div>

            <div className="relative flex justify-center items-center h-full">
              <img
                src={whyChooseImage}
                className="relative z-10 w-full max-w-md object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            <div
              className="relative overflow-hidden rounded-3xl min-h-[430px] group"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-[#0A0A0A]/80"></div>
              <div className="relative z-10 h-auto flex lg:justify-end items-center px-4 py-6 lg:py-9">
                <div className="max-w-[360px] text-white flex flex-col justify-center">
                  <h2 className="text-4xl text-[#C9A84C] font-bold mb-6">{t.pages.whyChoose.items[0]?.title || 'Coaching Level 101'}</h2>
                  <h3 className="text-xl font-semibold mb-4 font-[Montserrat]">{t.pages.whyChoose.items[0]?.title || 'Scheduling Made Simple'}</h3>
                  <p className="text-gray-100 mb-6">
                    {t.pages.whyChoose.items[0]?.desc || 'No more double-booking! Effortlessly plan your coaching sessions and never miss a beat.'}
                  </p>
                  <h3 className="text-xl font-semibold mb-5 font-[Montserrat]">{t.pages.whyChoose.items[1]?.title || 'Track, Improve, Repeat'}</h3>
                  <p className="text-gray-100">
                    {t.pages.whyChoose.items[1]?.desc || 'Watch your players grow and see the progress unfold, turning every session into a step toward success.'}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-3xl min-h-[350px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-[#0A0A0A]/80 "></div>
              <div className="relative z-10 p-8 text-white max-w-[360px] px-4 py-6 lg:py-9">
                <h2 className="text-4xl text-[#C9A84C] font-bold mb-8">{t.pages.whyChoose.items[2]?.title || 'Club Owners'}</h2>
                <div className="space-y-6 flex flex-col items-center">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 font-[Montserrat]">{t.pages.whyChoose.items[2]?.title || 'Run the Show'}</h3>
                    <p className="text-gray-100">
                      {t.pages.whyChoose.items[2]?.desc || 'Manage your club with ease—bookings, memberships, and finances all in one place.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4 font-[Montserrat]">{t.pages.whyChoose.items[2]?.title || 'Smart Insights, Big Impact'}</h3>
                    <p className="text-gray-100">
                      {t.pages.whyChoose.items[2]?.desc || 'Get the data you need to grow your club, boost engagement, and keep your members coming back.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlayLikePro />
      <CTASection t={t} />
    </>
  )
}
function CTASection({ t }) {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1800')",
      }}
    >
      <div className="absolute inset-0 bg-[#0A0A0A]/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 via-transparent to-transparent"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl lg:text-2xl font-bold text-white">
          {t.pages.whyChoose.title}
        </h2>

        <p className="mt-6 text-gray-200 max-w-3xl mx-auto">
          {t.pages.whyChoose.subtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-5">
          <button
            type="button"
            className="bg-[#C9A84C] text-[#0A0A0A] px-5 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 hover:bg-[#E8D5A3] hover:scale-105 shadow-xl"
          >
            {t.hero.cta}
          </button>

          <button
            type="button"
            className="border border-[#E8D5A3] text-white px-5 py-2.5 text-sm font-bold rounded-xl  backdrop-blur-md bg-white/10 transition-all duration-300 hover:bg-[#E8D5A3] hover:text-[#0A0A0A] hover:border-[#E8D5A3]"
          >
            {t.footer.buttons.register}
          </button>
        </div>
      </div>
    </section>
  )
}